export const saviyntKnowledge = {

  bindingVariables: [

    {
  keywords: [
    'request id',
    'reqid',
    'request identifier'
  ],
  answer: '#{reqid}'
},

    {
  keywords: [
    'request access key',
    'requestaccesskey'
  ],
  answer: '#{requestaccesskey}'
},

    {
  keywords: [
    'quorum'
  ],
  answer: '#{quorum}'
},
{
  keywords: [
    'requestor',
    'requestor name'
  ],
  answer: 'requestMap.get("requestor")'
},

{
  keywords: [
    'request date',
    'requestdate'
  ],
  answer: 'requestMap.get("requestdate")'
},

{
  keywords: [
    'user name',
    'username'
  ],
  answer: 'requestMap.get("user_name")'
}

  ],

  assignmentHandlers: [

    {
  keywords: [
  'manager',
  'manager handler'
],
  answer:
    'com.saviynt.workflowmgt.managerAssignmentHandler'
},
{
  keywords: [
    'manager manager',
    "manager's manager",
    'managers manager',
    'manager manager approval'
  ],
  answer:
    'com.saviynt.workflowmgt.ManagersManagerAssignmentHandler'
},

    {
  keywords: [
    'resource owner',
    'resource owner approval',
    'owner approval'
  ],
  answer:
    'com.saviynt.workflowmgt.resourceownerAssignmentHandler'
}

  ],
conditions: [

  {
  keywords: [
    'entitlement null check',
    'check entitlement null',
    'entitlement is null',
    'null entitlement'
  ],
  answer:
    '#{(entitlementslist.get(requestaccesskey) == null ) eq true}'
},

 {
  keywords: [
    'entitlement exists',
    'does entitlement exist',
    'check entitlement exists',
    'entitlement exist'
  ],
  answer:
    '#{(entitlementslist.get(requestaccesskey) == null ) ne true}'
}

],
workflowComponents: [

  {
    keywords: [
  'manager approval component',
  'manager approval node',
  'manager approval properties'
],
    answer:
`Parameters:
- Name
- MC Risk
- Notification Email Template
- Notification Email Template (Requestor)
- Reminder Email Template
- Reminder Due Date
- Include Remove Access

Connections:
- Approved
- Rejected
- Escalation`
  }

]
}