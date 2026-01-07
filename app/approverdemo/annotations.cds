using issueservice as service from '../../srv/issueservice';
annotate service.Issue with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Issue ID}',
                Value : IssueID,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order ID}',
                Value : OrderID,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Issue Types}',
                Value : IssueTypes_code,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Solution Types}',
                Value : SolutionTypes_code,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Issue Status}',
                Value : IssueStatus_code,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Order ID}',
            Value : OrderID,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Issue ID}',
            Value : IssueID,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Issue Types}',
            Value : IssueTypes_code,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Solution Types}',
            Value : SolutionTypes_code,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Issue Status}',
            Value : IssueStatus_code,
        },
    ],
);

annotate service.Issue with {
    IssueTypes @Common.ValueList : {
        $Type : 'Common.ValueListType',
        CollectionPath : 'IssueTypes',
        Parameters : [
            {
                $Type : 'Common.ValueListParameterInOut',
                LocalDataProperty : IssueTypes_code,
                ValueListProperty : 'code',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'description',
            },
        ],
    }
};

annotate service.Issue with {
    SolutionTypes @Common.ValueList : {
        $Type : 'Common.ValueListType',
        CollectionPath : 'SolutionTypes',
        Parameters : [
            {
                $Type : 'Common.ValueListParameterInOut',
                LocalDataProperty : SolutionTypes_code,
                ValueListProperty : 'code',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'description',
            },
        ],
    }
};

annotate service.Issue with {
    IssueStatus @Common.ValueList : {
        $Type : 'Common.ValueListType',
        CollectionPath : 'IssueStatus',
        Parameters : [
            {
                $Type : 'Common.ValueListParameterInOut',
                LocalDataProperty : IssueStatus_code,
                ValueListProperty : 'code',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'description',
            },
        ],
    }
};

