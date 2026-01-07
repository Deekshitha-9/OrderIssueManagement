sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'approverdemo',
            componentId: 'IssueList',
            contextPath: '/Issue'
        },
        CustomPageDefinitions
    );
});