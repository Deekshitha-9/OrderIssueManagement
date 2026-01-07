sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"approverdemo/test/integration/pages/IssueList",
	"approverdemo/test/integration/pages/IssueObjectPage"
], function (JourneyRunner, IssueList, IssueObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('approverdemo') + '/test/flp.html#app-preview',
        pages: {
			onTheIssueList: IssueList,
			onTheIssueObjectPage: IssueObjectPage
        },
        async: true
    });

    return runner;
});

