using db from '../db/schema';

service MyService {
  @odata.draft.enabled
  // entity order as projection on db.Order where OrderStatus = 'Delivered';
  entity order as projection on db.Order;
  entity Issue as projection on db.Issue;
  entity IssueTypes as projection on db.IssueTypes;
  entity SolutionTypes as projection on db.SolutionTypes;
  entity IssueStatus as projection on db.IssueStatus ;
  entity comment as projection on db.Comment;
  entity attachment as projection on db.Attachment;
  
  entity Approvers as projection on db.Approvers ;
  entity ApprovalHistory as projection on db.ApprovalHistory;

  function addComment(CommentId:String,IssueID:String,CommentText:String)returns String;
  function commentDraft(IssueID:String,CommentText:String)returns String;

  function SendForApproval(
    OrderID : String,
    IssueID:String,
    // approverLevel       : Integer,
    // approverName     : String,
    // approverEmail   : String,
    // Status          : String,  
    // ApprovedAt     : Timestamp,
    // DaysTaken      : Integer,
) returns String;
}

annotate MyService.order with
  @Capabilities.InsertRestrictions: {
    Insertable: false
  };





