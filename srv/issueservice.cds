using db from '../db/schema';

service issueservice {
  entity Issue as projection on db.Issue;
  entity IssueTypes as projection on db.IssueTypes;
  entity SolutionTypes as projection on db.SolutionTypes;
  entity IssueStatus as projection on db.IssueStatus;
  entity comment as projection on db.Comment;
  entity attachment as projection on db.Attachment;
  entity Approvers as projection on db.Approvers ;
  entity ApprovalHistory as projection on db.ApprovalHistory;


  function approverComment (
    IssueID  : String,
    CommentText : String
  )returns String;

  function ResumeWorkflow(
  issueID : String,
  OrderID : String,
  IssueStatus : String
  ) returns String;

  function Reject(
  IssueID  : String,
  OrderID : String
  ) returns String;
}

annotate issueservice.Issue with
  @Capabilities.InsertRestrictions: {
    Insertable: false
  };
