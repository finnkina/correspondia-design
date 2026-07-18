# Kernel Revision And Activation Lifecycle

Template status: conformant

## Nodes

- Candidate Revision: `diagram.semantic.node.state`
- Approval: `diagram.semantic.node.approval`
- Activated Revision: `diagram.semantic.node.state`
- Rollback: `diagram.semantic.node.transition`

## Relationships

- approval approves active: `diagram.semantic.relationship.approves`
- draft transitions to active: `diagram.semantic.relationship.transitions-to`
- rollback transitions to draft: `diagram.semantic.relationship.transitions-to`

## Accessibility

Show revision activation lifecycle.

