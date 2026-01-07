sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    "use strict";

    return {
        Reject: async function () {
            debugger
            sap.ui.getCore().byId(
                "approverdemo::IssueObjectPage--fe::CustomSubSection::Comments--Input"
            ).setValue("");

            const oModel = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::CustomSubSection::Comments--Input").getModel()
            const IssueID = sap.ui.core.Element.getElementById("approverdemo::IssueObjectPage--fe::FormContainer::GeneratedFacet1::FormElement::DataField::IssueID::Field-display").getText()
            const oFunction = oModel.bindContext("/Reject(...)");
            oFunction.setParameter("IssueID", IssueID);
            await oFunction.execute();
            MessageToast.show("Rejected");
            const oContext = sap.ui.core.Element.getElementById(
                "approverdemo::IssueObjectPage--fe::CustomSubSection::ApprovalHistory--_IDGenTable1"
            ).getBindingContext();

            oContext.requestSideEffects([{
                $NavigationPropertyPath: "IssuetoApprovalHistory"
            }]);
        }

};
});