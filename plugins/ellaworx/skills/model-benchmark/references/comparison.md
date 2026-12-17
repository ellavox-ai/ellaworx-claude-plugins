# Synthetic review and scorecard

Example review after showing the full schema and sanitized cases to the owner:

> Acme staging, main/cancel@1.0.0. Provider A / model X and provider B /
> model Y will each receive the same schema and three messages in the table
> below, without the answer column. One pass, five-second timeout, three
> connector calls, six billed model runs, no fallback or retries. Stop on the
> first error. Prices are unavailable and there is no enforced dollar cap.
> Do you approve sharing these inputs with both providers and spending provider
> credit on these six runs at unknown total cost?

Wait. The following illustrates analysis of separately supplied results only.

| Input | Owner label | X | Y |
| --- | --- | --- | --- |
| Please close my subscription | true | true | true |
| What would cancellation cost? | false | false | true |
| I might leave | unknown | false | false |

| Model | Successful | Correct on labeled | Median latency | Recorded USD |
| --- | --- | --- | --- | --- |
| X | 3/3 | 2/2 | 410 ms | 0.003 (3/3) |
| Y | 3/3 | 1/2 | 280 ms | 0.001 (2/3) |

The models agree on the unlabeled case. Its correctness is unknown.
X handled the fee question better. Y was faster and one price is missing.
Two labels cannot establish a general winner. Collect more examples of
fee inquiries versus explicit cancellation before considering a switch.
