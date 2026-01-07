sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("basic.controller.BASIC", {

        onNameChange: function (oEvent) {
            const sValue = oEvent.getParameter("value");
            const oWizard = this.byId("wizard");
            const oStep2 = this.byId("step2");

            if (sValue.length > 6) {
                oWizard.validateStep(oStep2);
            } else {
                oWizard.invalidateStep(oStep2);
            }
        }

    });
});
