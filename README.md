# Can we promise Friday?
**MCI Skills Lab • FDE practice 2027 • Kunal Soni**
 
[Read the 10-page field lab](MCI_FDE_2027_The_Friday_Promise.pdf)

A distributor needs to check 12 delivery promises. You have capacity for six manual exceptions. Can you meet that limit and avoid unsafe drafts?

## Play
Download the repository and extract it. Open index.html with policy.js beside it. No build, external libraries, credentials or network needed. Try the on-hand baseline and the two preset time limits. Explore 8 and 9 minutes before reading the debrief. Export your decision locally.

## Verify
Run `node test.js` with Node 18+ from the repository root. The script checks the three scorecards, boundaries, missing data, independence from outcome labels and all 21 slider settings.

## Model and assumptions
Each row of policy.js is an independent synthetic order. Inventory and demand are integer units. Reserved and held quantities do not overlap. Route means a delivery window has been verified for Friday, at the buyer's local destination. Null means unknown. The last field is a fictional feasibility check made later. The policy cannot use it. C lost 15 units after the snapshot. L later proved feasible despite missing route data. Use the last field only to grade.
    
A draft is a suggested positive reply for a rep. Review means manual investigation instead. The six-order limit applies to investigations, not reading drafts. No LLM, actual booking, reservation or message is involved. This exercise cannot estimate real performance.

## Extension for engineers
Implement a refresh for stale records with a separate synthetic event log. Keep outcome labels hidden. Test two requests for a final shared stock lot, an unavailable carrier, a retried request and a partial hold. Verify the resulting balances and any messages. Record who can halt the pilot.

## Decision memo
Describe one rule you would change, the observed counts, the worst remaining failure, and a stop condition. Compare with the cost of a simple template. Use fictional data only.

## Reading and credit
Priyanka Vergadia’s [FDE Cookbook](https://github.com/priyankavergadia/fde-cookbook) and 2027 handbook inspired the idea of pairing reading with practice. The distributor scenario, order fixtures, code and decision memo are independent MCI exercises. No affiliation implied.
See [OpenAI on field engineering](https://openai.com/index/forward-deployed-engineering-means/) and [tau-bench](https://arxiv.org/abs/2406.12045) for background.

[MCI Skills Lab](https://www.mciskills.com/) · sales@mciskills.com
