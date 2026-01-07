sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"orderissue2/test/integration/pages/orderList",
	"orderissue2/test/integration/pages/orderObjectPage",
	"orderissue2/test/integration/pages/IssueObjectPage"
], function (JourneyRunner, orderList, orderObjectPage, IssueObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('orderissue2') + '/test/flp.html#app-preview',
        pages: {
			onTheorderList: orderList,
			onTheorderObjectPage: orderObjectPage,
			onTheIssueObjectPage: IssueObjectPage
        },
        async: true
    });

    return runner;
});

