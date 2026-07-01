export function analyzeGraph(
  nodes,
  edges
) {

  const managerCount =
    nodes.filter(
      n =>
        n.data.nodeType?.includes(
          'Manager Approval'
        )
    ).length

  const resourceOwnerCount =
    nodes.filter(
      n =>
        n.data.nodeType?.includes(
          'Resource Owner Approval'
        )
    ).length

  return {

    managerCount,

    resourceOwnerCount

  }

}
export function explainGraph(
  nodes,
  edges
) {

  const managerCount =
    nodes.filter(
      n =>
        n.data.nodeType?.includes(
          'Manager Approval'
        )
    ).length

  const resourceOwnerCount =
    nodes.filter(
      n =>
        n.data.nodeType?.includes(
          'Resource Owner Approval'
        )
    ).length

  if (
    managerCount === 1 &&
    resourceOwnerCount === 0
  ) {

    return `This is a one-level approval workflow.

Manager approval is followed by access grant.

Rejected requests go to Rejected Access and the workflow ends.`

  }

  if (
    managerCount === 1 &&
    resourceOwnerCount === 1
  ) {

    return `This is a two-level approval workflow.

Manager Approval is followed by Resource Owner Approval.

Approved requests are granted.

Rejected requests go to Rejected Access and the workflow ends.`

  }

  return 'Workflow structure recognized.'

}
export function explainRejection(
  nodes,
  edges
) {

  const rejectNode = nodes.find(
    n =>
      n.data.nodeType?.includes(
        'Rejected Access'
      )
  )

  if (!rejectNode) {

    return 'No rejection path found.'

  }

  return 'Rejected requests are sent to Rejected Access and the workflow ends.'

}
export function explainApproval(
  nodes,
  edges
) {

  const grantNode = nodes.find(
    n =>
      n.data.nodeType?.includes(
        'Grant Access'
      )
  )

  if (!grantNode) {

    return 'No approval path found.'

  }

  return 'Approved requests are granted and the workflow ends.'

}