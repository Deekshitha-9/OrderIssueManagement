sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (MessageToast, MessageBox) {
    "use strict";

    return {
        Approve: async function (oContext, aSelectedContexts) {
            debugger

            let IssueIdvalue = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::IssueID::Field-display");

            let IssueID = IssueIdvalue.getText();
            console.log("IssueID:", IssueID);

            let CommentText = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::CustomSubSection::Comments--Input");

            let Text = CommentText.getValue();

            if (!Text || Text.trim() === "") {
                MessageBox.error("Please enter the comment");
                return;
            }

            try {
                let oModel = IssueIdvalue.getModel();
                let oFunc = oModel.bindContext("/approverComment(...)");

                oFunc.setParameter("IssueID", IssueID);
                oFunc.setParameter("CommentText", Text);

                await oFunc.execute();

                let result = oFunc.getBoundContext().getObject();
                console.log("Action Result:", result);

                MessageToast.show("Approved successfully");

            } catch (Error) {
                console.error(Error);
                MessageBox.error("Error while approving the issue");
            }


            const oModel = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::CustomSubSection::Comments--Input").getModel()
            // const issueID = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::IssueID::Field-display").getText()
            const oFunction = oModel.bindContext("/ResumeWorkflow(...)");
            oFunction.setParameter("issueID", IssueID);
            // oFunction.setParameter("OrderID", IssueID);
            await oFunction.execute();
            MessageToast.show("Sent for approval");
            const Context = sap.ui.core.Element.getElementById(
                "approverdemo::IssueObjectPage--fe::CustomSubSection::ApprovalHistory--_IDGenTable1"
            ).getBindingContext();

            Context.requestSideEffects([{
                $NavigationPropertyPath: "IssuetoApprovalHistory"
            }]);
        }

    };
});
