using MyService as service from '../../srv/service';
annotate service.order with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order ID}',
                Value : OrderID,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Customer ID}',
                Value : CustomerID,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order Product}',
                Value : OrderProduct,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order Amount}',
                Value : OrderAmount,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order Date}',
                Value : OrderDate,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Order Status}',
                Value : OrderStatus,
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
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Issue',
            ID : 'Issue',
            Target : 'OrdertoIssue/@UI.LineItem#Issue',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : CustomerID,
            Label : '{i18n>Customer ID}',
        },
        {
            $Type : 'UI.DataField',
            Value : OrderAmount,
            Label : '{i18n>Order Amount}',
        },
        {
            $Type : 'UI.DataField',
            Value : OrderDate,
            Label : '{i18n>Order Date}',
        },
        {
            $Type : 'UI.DataField',
            Value : OrderProduct,
            Label : '{i18n>Order Product}',
        },
        {
            $Type : 'UI.DataField',
            Value : OrderStatus,
            Label : '{i18n>Order Status}',
        },
    ],
);

annotate service.Issue with @(
    UI.LineItem #Issue : [
        {
            $Type : 'UI.DataField',
            Value : IssueID,
            Label : '{i18n>Issue ID}',
        },
        {
            $Type : 'UI.DataField',
            Value : IssueStatus_code,
            Label : '{i18n>Issue Status}',
        },
        {
            $Type : 'UI.DataField',
            Value : IssueTypes_code,
            Label : '{i18n>Issue Types}',
        },
        {
            $Type : 'UI.DataField',
            Value : OrderID,
            Label : '{i18n>Order ID}',
        },
        {
            $Type : 'UI.DataField',
            Value : SolutionTypes_code,
            Label : '{i18n>Solution Types}',
        },
    ],
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            ID : 'GeneralInformation',
            Target : '@UI.FieldGroup#GeneralInformation',
        },
    ],
    UI.FieldGroup #GeneralIn : {
        $Type : 'UI.FieldGroupType',
        Data : [
        ],
    },
    UI.FieldGroup #GeneralInformation : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : IssueID,
                Label : '{i18n>Issue ID}',
            },
            {
                $Type : 'UI.DataField',
                Value : IssueStatus_code,
                Label : '{i18n>Issue Status}',
            },
            {
                $Type : 'UI.DataField',
                Value : IssueTypes_code,
                Label : '{i18n>Issue Types}',
            },
            {
                $Type : 'UI.DataField',
                Value : OrderID,
                Label : '{i18n>Order ID}',
            },
            {
                $Type : 'UI.DataField',
                Value : SolutionTypes_code,
                Label : '{i18n>Solution Types}',
            },
        ],
    },
);

annotate service.Issue with {
    IssueStatus @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'IssueStatus',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : IssueStatus_code,
                    ValueListProperty : 'code',
                },
            ],
            Label : 'IssueStatus',
        },
        Common.ValueListWithFixedValues : true,
)};

annotate service.Issue with {
    IssueTypes @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'IssueTypes',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : IssueTypes_code,
                    ValueListProperty : 'code',
                },
            ],
            Label : 'Issue Types',
        },
        Common.ValueListWithFixedValues : true,
)};

annotate service.Issue with {
    SolutionTypes @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'SolutionTypes',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : SolutionTypes_code,
                    ValueListProperty : 'code',
                },
            ],
            Label : 'Solution Types',
        },
        Common.ValueListWithFixedValues : true,
)};

