# 007: A plan the user did not approve is the author's proposal

Decided 2026-12-12.

## Context

The page told the author to give the reviewer "the agreed plan". In a trial of five feature runs with the kit on a small demo project, every session handed its reviewer its own plan under that name, and in four of the five the user had never seen it: the session had built without asking. Three plans listed a change to existing behaviour as accepted, such as a new column in an export the request said must stay as it was. The reviewer saw the change, found it in the plan and passed it, or mentioned it as advice. A second reviewer, given the request and no plan, proved the same change as a break of the request, with a failing test.

The plan had become the author's way to approve its own choices. Decision 002 already says a pass from `adversarial-planner` is not the user's answer; nothing said the same of the plan itself.

## Decision

- The author tells the reviewer what in the plan the user approved. Approval is rarely all or nothing: the user answers the questions asked, and the author carries on past the assumptions it only stated.
- The reviewer holds the change to the request and to what the user approved. Everything else in the plan, and all of a plan that does not say, is the author's proposal.
- A change to existing behaviour that neither the request nor the approval covers is a finding even when the plan lists it as accepted. The reviewer proves it with a test of the behaviour as it was and says the choice is the user's.
- The author asks the user about such a finding. It neither fixes it nor passes over it: the page says so beside "Fix what it proves".

## Rejected

- **Giving the reviewer no plan at all.** It then cannot tell missing or extra scope from intended scope, which is the failure decision 002 fixed.
- **Requiring the user's approval of every plan.** That is a gate (decision 001). Small features are built without asking, and the page allows it.

## Consequences

- The author may still build on its own plan. What changes is that the choices in it reach the user as findings instead of passing unseen.
- A reviewer under an unapproved plan reports more, and some of it will be choices the user is happy with. That is the cost.
- The page and the reviewer prompt must both carry this; a test checks the wording on each side.
- Five runs of the same feature with this wording were read on 2026-12-13. Every author told its reviewer what the user had approved, and in four the final reply put the plan's own choices to the user, each with the reviewer's test. In the fifth the author had shown its plan with two questions and then called the whole plan approved. Those four ended with the reviewer's tests failing until the user answers, and with about three questions each. The full trial against a baseline, which decision 002 asks for, has not been rerun.
