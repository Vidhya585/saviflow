export function buildOneLevelManagerWorkflow() {

  const nodes = [

    {

      id: 'start',

      type: 'startEndNode',

      position: {

        x: 300,

        y: 50

      },

      data: {

        name: 'Start',

        nodeType: 'Start'

      }

    },
    {
    id: 'manager',
    type: 'taskNode',
    position: {
      x: 300,
      y: 200
    },
    data: {
      name: 'Manager Approval',
      nodeType: 'TASK : Manager Approval'
    }
  },
{
  id: 'grant',

  type: 'activityNode',

  position: {

    x: 150,

    y: 350

  },

  data: {

    name: 'Granted',

    nodeType: 'Activity : Grant Access'

  }

},

{
  id: 'reject',

  type: 'activityNode',

  position: {

    x: 450,

    y: 350

  },

  data: {

    name: 'Rejected',

    nodeType: 'Activity : Rejected Access'

  }

},
    {

      id: 'end',

      type: 'startEndNode',

      position: {

        x: 300,

        y: 500

      },

      data: {

        name: 'End',

        nodeType: 'End'

      }

    }

  ]

 const edges = [

  {
    id: 'start-manager',

    source: 'start',

    target: 'manager'

  },

{
  id: 'manager-grant',

  source: 'manager',

  sourceHandle: 'approved',

  target: 'grant'

},

{
  id: 'manager-reject',

  source: 'manager',

  sourceHandle: 'rejected',

  target: 'reject'

},

  {
    id: 'grant-end',

    source: 'grant',

    target: 'end'

  },

  {
    id: 'reject-end',

    source: 'reject',

    target: 'end'

  }

]

  return {

    nodes,

    edges

  }

}
export function buildAutoApprovalWorkflow() {

  const nodes = [

    {

      id: 'start',

      type: 'startEndNode',

      position: {

        x: 300,

        y: 50

      },

      data: {

        name: 'Start',

        nodeType: 'Start'

      }

    },

    {

      id: 'grant',

      type: 'activityNode',

      position: {

        x: 300,

        y: 250

      },

      data: {

        name: 'Granted',

        nodeType: 'Activity : Grant Access'

      }

    },

    {

      id: 'end',

      type: 'startEndNode',

      position: {

        x: 300,

        y: 450

      },

      data: {

        name: 'End',

        nodeType: 'End'

      }

    }

  ]

  const edges = [

    {

      id: 'start-grant',

      source: 'start',

      target: 'grant'

    },

    {

      id: 'grant-end',

      source: 'grant',

      target: 'end'

    }

  ]

  return {

    nodes,

    edges

  }

}
export function buildTwoLevelManagerWorkflow() {

  const nodes = [

  {

    id: 'start',

    type: 'startEndNode',

    position: {

      x: 300,

      y: 50

    },

    data: {

      name: 'Start',

      nodeType: 'Start'

    }

  },

  {

    id: 'manager',

    type: 'taskNode',

    position: {

      x: 300,

      y: 200

    },

    data: {

      name: 'Manager Approval',

      nodeType: 'TASK : Manager Approval'

    }

  },

  {

    id: 'resourceowner',

    type: 'taskNode',

    position: {

      x: 500,

      y: 350

    },

    data: {

      name: 'Application Owner',

      nodeType: 'TASK : Resource Owner Approval'

    }

  },

  {

    id: 'grant',

    type: 'activityNode',

    position: {

      x: 350,

      y: 550

    },

    data: {

      name: 'Granted',

      nodeType: 'Activity : Grant Access'

    }

  },

  {

    id: 'reject',

    type: 'activityNode',

    position: {

      x: 50,

      y: 350

    },

    data: {

      name: 'Rejected',

      nodeType: 'Activity : Rejected Access'

    }

  },

  {

    id: 'end',

    type: 'startEndNode',

    position: {

      x: 250,

      y: 700

    },

    data: {

      name: 'End',

      nodeType: 'End'

    }

  }

]

  const edges = [

  {

    id: 'start-manager',

    source: 'start',

    target: 'manager'

  },

{
  id: 'manager-resourceowner',

  source: 'manager',

  sourceHandle: 'approved',

  target: 'resourceowner'
},

{
  id: 'resourceowner-grant',

  source: 'resourceowner',

  sourceHandle: 'approved',

  target: 'grant'
},

{
  id: 'resourceowner-reject',

  source: 'resourceowner',

  sourceHandle: 'rejected',

  target: 'reject'
},

  {

    id: 'grant-end',

    source: 'grant',

    target: 'end'

  },

  {

    id: 'reject-end',

    source: 'reject',

    target: 'end'

  },
{
  id: 'manager-reject',

  source: 'manager',

  sourceHandle: 'rejected',

  target: 'reject'
}
]

  return {

    nodes,

    edges

  }

}