const cds = require('@sap/cds');
const axios = require('axios');
const ApproverDetails = require('./approvers');

module.exports = cds.service.impl(async function () {

    const { UPDATE } = cds.ql;
    const { comment, Issue } = this.entities;
    
    //approvercomment in usercomment row but next line
    this.on('approverComment', async (req) => {
        debugger
        const { IssueID, CommentText } = req.data;

        if (!IssueID || !CommentText) {
            req.error(400, 'IssueID and CommentText required');
        }

        // 1️⃣ Get existing comment text
        // const existing = await cds.tx(req).run(
        //   SELECT.one.from(comment).columns('CommentText').where({ IssueID })
        // );

        // let finalText = CommentText;

        // if (existing && existing.CommentText) {
        //   finalText =
        //     existing.CommentText +
        //     "\n[APPROVER]:  " +
        //     CommentText;
        // }

        // // 2️⃣ Update SAME row
        // await cds.tx(req).run(
        //   UPDATE(comment)
        //     .set({ CommentText: finalText })
        //     .where({ IssueID })
        // );

        await cds.tx(req).run(
            INSERT.into(comment).entries({
                IssueID: IssueID,
                CommentText: `[APPROVER]: ${CommentText}`
            })

        );
        return 'Comment updated';
    });

    this.on('ResumeWorkflow', async function (req) {
        debugger;

        const IssueID = req.data.issueID;
        const orderID = req.data.OrderID;

        // 1️⃣ SELECT workflow instance id from Issue table
        const result = await cds.run(
            SELECT.one
                .from('Issue')
                .columns('InstanceId')
                .where({ IssueID: IssueID })
        );

        if (!result || !result.InstanceId) {
            throw new Error("Workflow instance ID not found for issue " + IssueID);
        }

        const executionId = result.InstanceId;
        console.log("WorkflowInstanceId:", executionId);




        try { // 🔹 Get OAuth token
            const client = 'sb-f7dd4ca8-56ef-4144-ac41-0a8228c55f72!b556487|xsuaa!b49390';
            const secret = '3f252850-5bf4-4b0f-8ed9-2dd4129b2cfd$Vf1XeK7KHTNT3T0uwGq9Ivd8JzYyqu5_ZL1tO8LZESw=';
            const auth = Buffer.from(client + ':' + secret).toString('base64');

            const tokenResponse = await axios.post(
                'https://096b6e52trial.authentication.us10.hana.ondemand.com/oauth/token?grant_type=client_credentials',
                null,
                {
                    headers: { Authorization: 'Basic ' + auth }
                }
            );

            const { Issue } = this.entities;
            debugger
            await UPDATE(Issue)
                .set({
                    IssueStatus_code: "RESOLVED"
                })
                .where({ IssueID });

            var currentresp = await axios.get(`https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/workflow/rest/v1/workflow-instances/${executionId}/context`,
                {
                    headers: {
                        'Authorization': 'Bearer ' + tokenResponse.data.access_token,
                        "Content-Type": "application/json"
                        // Add authorization if required

                    }
                });
            console.log("Response Body:", currentresp.data.startEvent.currentLevel);
            const nextapprover = await cds.run(
                SELECT.one
                    .from('Approvers')
                    .columns('approverName', 'approverEmail')
                    .where({ approverLevel: currentresp.data.startEvent.currentLevel + 1 })
            );

            console.log(nextapprover);

            debugger
            // await cds.run(
            //     UPDATE('ApprovalHistory')
            //         .set({
            //             Status: 'Approved',
            //             ApprovedAt: new Date()
            //         })
            //         .where({
            //             IssueID: IssueID,
            //             approverLevel: currentresp.data.startEvent.currentLevel
            //         })
            // );
            // 1️⃣ Get current level FIRST
            const currentLevel = currentresp.data.startEvent.currentLevel;
            // 2️⃣ Approval time
            const approvalTime = new Date();
            // 3️⃣ Find previous timestamp
            let previousTimestamp;
            // 4️⃣ Calculate DaysTaken
            if (currentLevel === 1) {
                // const issueCreated = await SELECT.one
                //     .from('Issue')
                //     .columns('createdAt')
                //     .where({ IssueID: IssueID });

                // previousTimestamp = new Date(issueCreated.createdAt);
                 // Treat first-level approval as started today
                previousTimestamp = new Date();
                previousTimestamp.setHours(0, 0, 0, 0);

            } else {
                const prevHistory = await SELECT.one
                    .from('ApprovalHistory')
                    .columns('ApprovedAt')
                    .where({
                        IssueID: IssueID,
                        OrderID: orderID,
                        approverLevel: currentLevel - 1
                    });

                previousTimestamp = new Date(prevHistory.ApprovedAt);
            }
            // 4️⃣ Calculate DaysTaken
            const diffMs = approvalTime - previousTimestamp;
            const daysTaken =  Math.max(
            1,
            Math.floor(diffMs / (1000 * 60 * 60 * 24))
            );
           // 5️⃣ UPDATE CURRENT approver ONCE
             await cds.run(
                UPDATE('ApprovalHistory')
                    .set({
                        Status: 'Approved',
                        ApprovedAt: new Date(),
                        DaysTaken: daysTaken,

                    })
                    .where({
                        IssueID: IssueID,
                        approverLevel: currentresp.data.startEvent.currentLevel
                    })
            );
            // const updatedRows = await UPDATE('ApprovalHistory')
            //     .set({
            //         Status: "Approved",
            //         ApprovedAt: approvalTime,
            //         DaysTaken: daysTaken,
            //     })
            //     .where({
            //         IssueID: IssueID,
            //         OrderID: orderID,
            //         approverLevel: currentLevel,
            //         Status: 'PENDING'
            //     });

            // 6️⃣ INSERT NEXT-LEVEL approvers AFTER update
            debugger
            const approvers = await cds.run(
                SELECT.from('Approvers')
                    .columns(['approverId', 'approverName', 'approverEmail', 'approverLevel'])
                    .where({ approverLevel: currentresp.data.startEvent.currentLevel + 1 })
            );
            debugger
            const entries = approvers.map(a => ({
                IssueID: IssueID,
                OrderID: orderID,
                approverLevel: a.approverLevel,
                approverName: a.approverName,
                approverEmail: a.approverEmail,
                Status: 'PENDING',
                ApprovedAt: null,
                DaysTaken: null
            }));
            await cds.run(
                INSERT.into('ApprovalHistory').entries(entries)
            );

            //  const updatedRows = await UPDATE('ApprovalHistory')
            //     .set({
            //         Status: "Approved",
            //         ApprovedAt: approvalTime,
            //         DaysTaken: daysTaken
            //     })
            //     .where({
            //         IssueID: IssueID,
            //         OrderID: orderID,
            //         approverLevel: currentLevel,
            //         Status: 'PENDING'
            //     });

           
            debugger
            const approver = await cds.run(
                SELECT.one
                    .from('Approvers')
                    .columns('approverName', 'approverEmail')
                    .where({ approverLevel: currentresp.data.startEvent.currentLevel + 1 })
            );

            const bodyy = JSON.parse(JSON.stringify({
                "executionId": executionId,
                "inputs": {
                    "status": "Approved",
                    "clevel": currentresp.data.custom.clevel,
                    "_name": approver.approverName,
                    "email": approver.approverEmail
                }
            }
            ));


            // 🔹 Resume workflow (Wait for API Call)
            await axios.post(
                `https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/unified/v1/triggers/api/us10.096b6e52trial.3rdappln.aPICall`,
                bodyy,
                {
                    headers: {
                        'Authorization': 'Bearer ' + tokenResponse.data.access_token,
                        'irpa-api-key': "q-YvEkEbqOEJ5xyfFqTqlBjLK3EVmRG_"
                    }
                }
            );
            // updating the status field to approved on click on approve button
            await UPDATE(Issue)
                .set({
                    status: "Approved"
                })
                .where({ IssueID: IssueID });
        } catch (error) {
            console.log(error)
        }
        return "success";



    });

    this.on('Reject', async function (req) {
        debugger;

        const IssueID = req.data.IssueID;
        const orderID = req.data.OrderID;

        // 1️⃣ SELECT workflow instance id from Issue table
        const result = await cds.run(
            SELECT.one
                .from('Issue')
                .columns('InstanceId')
                .where({ IssueID: IssueID })
        );

        if (!result || !result.InstanceId) {
            throw new Error("Workflow instance ID not found for issue " + IssueID);
        }

        const executionId = result.InstanceId;
        console.log("WorkflowInstanceId:", executionId);




        try { // 🔹 Get OAuth token
            const client = 'sb-f7dd4ca8-56ef-4144-ac41-0a8228c55f72!b556487|xsuaa!b49390';
            const secret = '3f252850-5bf4-4b0f-8ed9-2dd4129b2cfd$Vf1XeK7KHTNT3T0uwGq9Ivd8JzYyqu5_ZL1tO8LZESw=';
            const auth = Buffer.from(client + ':' + secret).toString('base64');

            const tokenResponse = await axios.post(
                'https://096b6e52trial.authentication.us10.hana.ondemand.com/oauth/token?grant_type=client_credentials',
                null,
                {
                    headers: { Authorization: 'Basic ' + auth }
                }
            );

            const { Issue } = this.entities;
            debugger
            await UPDATE(Issue)
                .set({
                    IssueStatus_code: "RESOLVED"
                })
                .where({ IssueID });

            var currentresp = await axios.get(`https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/workflow/rest/v1/workflow-instances/${executionId}/context`,
                {
                    headers: {
                        'Authorization': 'Bearer ' + tokenResponse.data.access_token,
                        "Content-Type": "application/json"
                        // Add authorization if required

                    }
                });
            console.log("Response Body:", currentresp.data.startEvent.currentLevel);
            const nextapprover = await cds.run(
                SELECT.one
                    .from('Approvers')
                    .columns('approverName', 'approverEmail')
                    .where({ approverLevel: currentresp.data.startEvent.currentLevel + 1 })
            );

            console.log(nextapprover);

            debugger
            // 1️⃣ Get current level FIRST
            const currentLevel = currentresp.data.startEvent.currentLevel;
            // 2️⃣ Approval time
            const approvalTime = new Date();
            // 3️⃣ Find previous timestamp
            let previousTimestamp;
            // 4️⃣ Calculate DaysTaken
            if (currentLevel === 1) {
                 // Treat first-level approval as started today
                previousTimestamp = new Date();
                previousTimestamp.setHours(0, 0, 0, 0);

            } else {
                const prevHistory = await SELECT.one
                    .from('ApprovalHistory')
                    .columns('ApprovedAt')
                    .where({
                        IssueID: IssueID,
                        OrderID: orderID,
                        approverLevel: currentLevel - 1
                    });

                previousTimestamp = new Date(prevHistory.ApprovedAt);
            }
            // 4️⃣ Calculate DaysTaken
            const diffMs = approvalTime - previousTimestamp;
            const daysTaken =  Math.max(
            1,
            Math.floor(diffMs / (1000 * 60 * 60 * 24))
            );
           // 5️⃣ UPDATE CURRENT approver ONCE
             await cds.run(
                UPDATE('ApprovalHistory')
                    .set({
                        Status: 'REJECTED',
                        ApprovedAt: new Date(),
                        DaysTaken: daysTaken,

                    })
                    .where({
                        IssueID: IssueID,
                        approverLevel: currentresp.data.startEvent.currentLevel
                    })
            );

            // 6️⃣ INSERT NEXT-LEVEL approvers AFTER update
            // debugger
            // const approvers = await cds.run(
            //     SELECT.from('Approvers')
            //         .columns(['approverId', 'approverName', 'approverEmail', 'approverLevel'])
            //         .where({ approverLevel: currentresp.data.startEvent.currentLevel + 1 })
            // );
            // debugger
            // const entries = approvers.map(a => ({
            //     IssueID: IssueID,
            //     OrderID: orderID,
            //     approverLevel: a.approverLevel,
            //     approverName: a.approverName,
            //     approverEmail: a.approverEmail,
            //     Status: 'PENDING',
            //     ApprovedAt: null,
            //     DaysTaken: null
            // }));
            // await cds.run(
            //     INSERT.into('ApprovalHistory').entries(entries)
            // );
           
            debugger
            const approver = await cds.run(
                SELECT.one
                    .from('Approvers')
                    .columns('approverName', 'approverEmail')
                    .where({ approverLevel: currentresp.data.startEvent.currentLevel  })
            );

            const bodyy = JSON.parse(JSON.stringify({
                "executionId": executionId,
                "inputs": {
                    "status": "REJECTED",
                    "clevel": currentresp.data.custom.clevel,
                    "_name": approver.approverName,
                    "email": approver.approverEmail
                }
            }
            ));


            // 🔹 Resume workflow (Wait for API Call)
            await axios.post(
                `https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/unified/v1/triggers/api/us10.096b6e52trial.3rdappln.aPICall`,
                bodyy,
                {
                    headers: {
                        'Authorization': 'Bearer ' + tokenResponse.data.access_token,
                        'irpa-api-key': "q-YvEkEbqOEJ5xyfFqTqlBjLK3EVmRG_"
                    }
                }
            );
            // updating the status field to approved on click on approve button
            await UPDATE(Issue)
                .set({
                    status: "REJECTED"
                })
                .where({ IssueID: IssueID });
        } catch (error) {
            console.log(error)
        }
        return "success";

    })

});