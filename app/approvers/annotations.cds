using ApproversService as service from '../../srv/approvers';
annotate service.Approvers with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Approver Id}',
                Value : approverId,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Approver Name}',
                Value : approverName,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Approver Email}',
                Value : approverEmail,
            },
            {
                $Type : 'UI.DataField',
                Label : '{i18n>Approver level}',
                Value : approverLevel,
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
            Label : '{i18n>Approver Id}',
            Value : approverId,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Approver Name}',
            Value : approverName,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Approver Email}',
            Value : approverEmail,
        },
        {
            $Type : 'UI.DataField',
            Label : '{i18n>Approver level}',
            Value : approverLevel,
        },
    ],
);

