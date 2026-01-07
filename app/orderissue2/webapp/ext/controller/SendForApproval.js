sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (MessageToast, MessageBox) {
    "use strict";
 
    return {
 
        SendForApproval: function () {
         
            debugger
            // let oCommentInput = sap.ui.core.Element.getElementById(
            //     "order::orderObjectPage--fe::FooterBar::CustomAction::SendForApproval"
            // );

            MessageBox.confirm("Would you like to proceed with the approval request", {
                actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                onClose: async function (sAction) {
                    if (sAction === MessageBox.Action.YES) {
                        
                        // ===== ADD START =====
                        debugger
                        const oModel = sap.ui.core.Element.getElementById("orderissue2::orderObjectPage--fe::FooterBar::CustomAction::SendForApproval").getModel()
                        const oCtx = oModel.bindContext("/SendForApproval(...)");
                        const issueID = sap.ui.core.Element.getElementById("orderissue2::orderObjectPage--fe::table::OrdertoIssue::LineItem::Issue-innerTable").getItems()[0].getBindingContext().getObject().IssueID
                        const orderID = sap.ui.core.Element.getElementById("orderissue2::orderObjectPage--fe::table::OrdertoIssue::LineItem::Issue-innerTable").getItems()[0].getBindingContext().getObject().OrderID

                        oCtx.setParameter("IssueID", issueID);
                        oCtx.setParameter("OrderID", orderID);
                        oCtx.setParameter("orderlevel", 2);
                        oCtx.setParameter("status", "completed");
                        oCtx.setParameter("currentlevel", 1);
                        

                        await oCtx.execute();
                       

                        MessageToast.show("Sent Successfully");
                        const oContext = sap.ui.core.Element.getElementById(
                            "orderissue2::orderObjectPage--fe::CustomSubSection::ApprovalHistory--_IDGenTable1"
                        ).getBindingContext();
 
                     oContext.requestSideEffects([{
                    $NavigationPropertyPath: "OrdertoApprovalHistory"
                     }]);
                    }
                }
            });
        },

    };
});



 