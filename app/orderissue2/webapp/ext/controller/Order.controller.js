sap.ui.define([
    'sap/ui/core/mvc/ControllerExtension'
], function (ControllerExtension) {
    'use strict';

    return ControllerExtension.extend('allorders.ext.controller.Orders', {

        override: {

            onInit: function () {
                const oModel = this.base.getExtensionAPI().getModel();
            },

            editFlow: {

                onBeforeSave: function (mParameters) {
                    debugger;
                    console.log("Apply button - Order page BEFORE save");
                },

                onAfterSave: function (mParameters) {
                    debugger;
                    console.log("Apply button - Order page AFTER save");

                    const oComment = sap.ui.core.Element.getElementById(
                        "orderissue2::IssueObjectPage--fe::CustomSubSection::Comments--commentsFragment-CommentTextArea"
                    );

                    if (oComment) {
                        oComment.setValue("");
                    }
                }
            }
        }
    });
});
