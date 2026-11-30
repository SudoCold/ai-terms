// Additional concepts for Set 2; no term is reused from Set 1.
export const set2Subjects = [
`Probability||Probability quantifies how likely an event is under a specified model. Values range from zero for impossible events to one for certain events.
Conditional Probability||Conditional probability measures how likely an event is given that another event has occurred. It helps update judgments when relevant information becomes available.
Bayes' Theorem||Bayes' theorem relates a hypothesis's probability after observing evidence to its prior probability and the likelihood of that evidence. It provides a formal rule for updating beliefs.
Prior Probability||A prior probability represents uncertainty about a hypothesis before considering the current evidence. It may reflect previous observations or an explicit modeling assumption.
Posterior Probability||A posterior probability represents uncertainty after incorporating evidence through a probabilistic model. It depends on both the prior and the evidence's likelihood.
Likelihood||Likelihood measures how compatible observed data is with a proposed parameter or hypothesis. It treats the observations as fixed while comparing alternative explanations.
Random Variable||A random variable assigns a numerical value to an uncertain outcome. Its probability distribution describes which values can occur and how likely they are.
Expected Value||An expected value is a probability-weighted average of possible numerical outcomes. A particular observation does not have to equal this average.
Variance||Variance measures how spread out a random variable's values are around its mean. It is the expected squared deviation from that mean.
Entropy||Entropy quantifies uncertainty in a probability distribution. A distribution spread across many plausible outcomes generally has higher entropy than a concentrated one.
Information Gain||Information gain measures how much an observation or split reduces uncertainty. Decision-tree algorithms can use it to select informative splits.
Bayesian Network||A Bayesian network represents conditional dependencies among variables using a directed acyclic graph. Its structure and conditional distributions define a joint probability model.
Markov Property||The Markov property means the present state contains the information needed to predict the next state under the model. Earlier history then adds no predictive information once that state is known.
Markov Decision Process|MDP|A Markov decision process models sequential decisions using states, actions, transition probabilities, and rewards. It provides a common framework for reinforcement learning.
Policy||A policy specifies how an agent chooses actions from observations or states. It may choose one action deterministically or assign probabilities to several actions.
Reward Function||A reward function assigns numerical feedback to an agent's outcomes or transitions. Poorly chosen rewards can encourage behavior that satisfies the score without meeting the intended goal.
Value Function||A value function estimates expected future cumulative reward from a state or state-action pair under specified assumptions. It helps compare choices beyond their immediate rewards.
Discount Factor||A discount factor controls the contribution of future rewards to a cumulative objective. Values below one reduce the weight of more distant rewards.
Exploration||Exploration means trying actions to learn about their consequences. An agent may temporarily sacrifice immediate reward to gain information that improves later choices.
Exploitation||Exploitation chooses actions expected to work well using current knowledge. Learning agents must often balance this with exploration of less certain choices.
Partially Observable Environment||A partially observable environment hides some information about its true state from the agent. The agent may need memory or a belief over possible states to act effectively.
Utility Function||A utility function assigns values to outcomes according to a modeled preference. Maximizing expected utility connects uncertain outcomes to a decision rule.
Objective Function||An objective function expresses the quantity an optimization procedure tries to maximize or minimize. It may combine prediction error, penalties, costs, or other goals.
Optimization||Optimization searches for a choice that improves a specified objective under given constraints. A result can be locally optimal without being the best possible choice overall.
Local Optimum||A local optimum is a solution no nearby allowed change improves. A better solution can still exist farther away in the search space.
Global Optimum||A global optimum is a best solution across the entire feasible search space. Several different solutions can share the same optimal objective value.
Combinatorial Explosion||Combinatorial explosion is rapid growth in the number of possibilities as a problem grows. It can make exhaustive search impractical even when checking one candidate is easy.
Greedy Algorithm||A greedy algorithm repeatedly chooses an immediately attractive option according to a rule. These local choices produce a global optimum only for certain problem structures.
Uniform-Cost Search||Uniform-cost search expands the frontier path with the lowest accumulated cost. With suitable nonnegative costs and termination conditions, it finds a least-cost solution.
Admissible Heuristic||An admissible heuristic never overestimates the true remaining cost to a goal. This property helps support optimality guarantees in certain search algorithms.
Propositional Logic||Propositional logic represents statements that are either true or false and combines them with logical operators. It does not directly describe variables or quantified relationships among objects.
First-Order Logic|FOL|First-order logic expresses properties of objects and relationships using variables and quantifiers. It can state rules such as every employee belongs to some department.
Predicate||A predicate describes a property or relationship that becomes a true-or-false statement when its arguments are specified. For example, taller-than can relate two people.
Logical Entailment||Logical entailment means a conclusion is true in every interpretation where the premises are true. It describes a semantic relationship rather than a particular reasoning algorithm.
Unification||Unification finds substitutions that make symbolic expressions match. Logic-based reasoning systems use it to apply general rules to specific facts.
Resolution||Resolution derives conclusions by combining logical clauses containing complementary statements. Repeated application can establish inconsistency and support proof by contradiction.
Semantic Network||A semantic network represents concepts and their relationships as connected nodes. The meaning and reasoning rules associated with its links depend on the representation.
Case-Based Reasoning||Case-based reasoning solves a new problem by retrieving and adapting similar past cases. The adapted solution can become another case for future use.
Causal Inference||Causal inference studies the effects of interventions rather than only associations. Credible conclusions require assumptions or research designs that address alternative explanations.
Counterfactual Reasoning||Counterfactual reasoning considers what would happen under an alternative condition or action. Its conclusions depend on a model of how changes affect outcomes.
Correlation||Correlation measures a statistical association between variables. An association alone does not establish that changing one variable causes the other to change.
Uncertainty||Uncertainty describes limitations in knowledge about outcomes, parameters, or the world. A system can represent some uncertainty numerically without capturing every source of error.
Robustness||Robustness is the ability to maintain acceptable behavior under specified disturbances or changes. It must be evaluated against the kinds of variation expected in use.
Adversarial Example||An adversarial example is an input deliberately constructed to cause an unwanted model response. The change may be subtle to people while strongly affecting the system.
Distribution Shift||Distribution shift occurs when data encountered in use differs statistically from data used to develop a model. Performance may deteriorate even if the training evaluation looked strong.
Data Provenance||Data provenance records where data came from and how it was transformed. It helps trace errors, assess suitability, and reproduce results.
Dataset||A dataset is an organized collection of examples or observations used for analysis or modeling. Its usefulness depends on relevance, coverage, quality, and the conditions of collection.
Annotation||Annotation adds descriptive information or labels to data. Clear guidelines and review help reduce inconsistency between annotators.
Ground Truth||Ground truth is the reference information treated as correct for a task or evaluation. It can still contain measurement errors, disagreements, or simplifying assumptions.
Benchmark||A benchmark is a standardized task or collection of tasks used to compare systems. Strong benchmark scores do not guarantee strong performance in every real application.
`,
`Bootstrapping||Bootstrapping estimates uncertainty or other statistical properties by repeatedly resampling observations with replacement. Its validity depends on how well the resampling scheme reflects the data-generating process.
Bagging||Bagging trains multiple models on resampled datasets and combines their predictions. It can reduce variability, particularly for unstable base learners such as deep decision trees.
Stacking||Stacking combines predictions from several models using another learned model. Training the combiner on out-of-fold predictions helps avoid leakage from the base learners.
Ensemble Learning||Ensemble learning combines multiple models to make a prediction. Gains depend on the quality and diversity of the component models.
Voting Classifier||A voting classifier combines class predictions or class probabilities from several models. The votes can be equally weighted or assigned different importance.
AdaBoost||AdaBoost builds an ensemble by emphasizing examples that earlier component models handled poorly. Its behavior can be sensitive to noisy labels and outliers.
Extra Trees||Extra Trees combines decision trees with additional randomization in feature-split selection. This can reduce variance while changing the balance between bias and predictive accuracy.
Gaussian Process|GP|A Gaussian process defines a probability distribution over functions through a mean and covariance function. It can provide predictions together with model-based uncertainty estimates.
Gaussian Mixture Model|GMM|A Gaussian mixture model represents a distribution as a weighted combination of Gaussian components. It can model overlapping clusters through probabilistic membership.
DBSCAN||DBSCAN groups points in dense regions and identifies points outside those regions as noise. Its results depend on the distance measure and density settings.
Hierarchical Clustering||Hierarchical clustering builds nested groups by repeatedly merging clusters or dividing them. A dendrogram shows the resulting hierarchy at different levels of detail.
Density Estimation||Density estimation learns how probability mass or density is distributed across possible observations. It can support sampling, anomaly detection, and probabilistic analysis.
Anomaly Detection||Anomaly detection identifies observations that differ from an expected pattern. An unusual observation may indicate an error, a rare event, or a meaningful discovery.
Isolation Forest||Isolation Forest detects anomalies by randomly partitioning observations. Points requiring fewer splits to isolate are treated as more unusual under the method.
One-Class Classification||One-class classification learns a boundary or description of a reference class. It can flag inputs that do not resemble that class without requiring examples of every possible alternative.
Association Rule Learning||Association rule learning discovers patterns describing which items or events tend to occur together. Such relationships express observed co-occurrence rather than causation.
Collaborative Filtering||Collaborative filtering recommends items using patterns of user-item interactions. Similar preferences or shared latent structure can reveal useful recommendations.
Content-Based Filtering||Content-based filtering recommends items using their attributes and a user's preferences. It can work without needing other users to have interacted with the same items.
Matrix Factorization||Matrix factorization approximates a matrix using products of smaller matrices. Recommendation systems often use the resulting latent factors to predict missing interactions.
Online Learning||Online learning updates a model as new observations arrive. It supports changing data streams but requires care about drift, feedback, and update quality.
Active Learning||Active learning selects examples whose labels are expected to improve a model efficiently. It can reduce annotation effort when the selected queries are informative.
Federated Learning||Federated learning coordinates training across participants while their raw data stays with them. Model updates can still reveal information unless additional protections are applied.
Multi-Task Learning||Multi-task learning trains related tasks together using shared structure or parameters. Sharing can help when tasks provide useful information for each other.
Metric Learning||Metric learning learns a representation or distance function that makes relevant items closer together. It is useful for retrieval, matching, and similarity-based prediction.
Ranking||Ranking orders candidates by estimated relevance or preference. It is evaluated using the quality of the order rather than only individual class predictions.
Pairwise Ranking||Pairwise ranking learns which of two candidates should be ordered first. Many pairwise comparisons can be combined to train a ranking model.
Calibration||Calibration describes whether predicted probabilities match observed outcome frequencies. Among cases assigned a probability near seventy percent, about seventy percent should occur in a well-calibrated model.
Brier Score||The Brier score measures squared error between predicted probabilities and observed class outcomes. A lower value indicates better probabilistic predictions under the specified evaluation setup.
Log Loss||Log loss penalizes a classifier for assigning low probability to the observed class. Confident incorrect predictions receive particularly large penalties.
Mean Absolute Error|MAE|Mean absolute error averages absolute differences between predictions and observed numeric values. Unlike squared error, it does not amplify large errors through squaring.
Root Mean Squared Error|RMSE|Root mean squared error is the square root of average squared prediction error. It is expressed in the target's units and gives greater influence to large errors.
Coefficient of Determination|R2|The coefficient of determination compares squared prediction error with a reference based on the observed target mean. It can be negative when a model performs worse than that reference.
Specificity||Specificity is the fraction of actual negative cases correctly identified as negative. It complements the false-positive rate in binary classification.
False Positive Rate|FPR|The false positive rate is the fraction of actual negatives incorrectly predicted as positive. It differs from the fraction of positive predictions that are wrong.
Precision-Recall Curve||A precision-recall curve shows the tradeoff between precision and recall as a decision threshold changes. It is often informative when the positive class is rare.
Decision Threshold||A decision threshold converts a score or probability into a class decision. Choosing it requires considering error costs and the intended use of predictions.
Stratified Sampling||Stratified sampling divides a population into groups and samples within each group. In classification splits, it can help preserve class proportions across subsets.
Time-Series Split||A time-series split trains on earlier observations and evaluates on later ones. It helps avoid using future information to predict the past.
Group Split||A group split keeps observations from the same group together when dividing data. It helps prevent related examples from leaking across training and evaluation.
Missing-Value Imputation||Missing-value imputation fills absent entries using a chosen rule or learned model. Imputation settings should be learned from training data rather than held-out evaluation data.
One-Hot Encoding||One-hot encoding represents a categorical value with a vector containing one active position. It avoids imposing an arbitrary numeric order on categories.
Ordinal Encoding||Ordinal encoding represents categories using ordered numeric values. It is appropriate when the order is meaningful or the model handles the encoding's implications.
Target Encoding||Target encoding represents a category using statistics of the target associated with it. Careful smoothing and out-of-fold computation help prevent leakage and overfitting.
Feature Selection||Feature selection chooses which input variables a model should use. Removing irrelevant or redundant variables can simplify a model without always improving its accuracy.
Permutation Importance||Permutation importance measures how much a model's evaluation worsens when one feature's values are shuffled. Correlated features and the chosen evaluation data affect its interpretation.
Partial Dependence||Partial dependence summarizes how a model's predictions vary with selected features after averaging over other inputs. Correlated inputs can make the resulting synthetic combinations unrealistic.
Grid Search||Grid search evaluates predefined combinations of hyperparameter values. It can be expensive when many settings or candidate values are included.
Random Search||Random search samples hyperparameter combinations from specified distributions. It can explore large search spaces more efficiently than a fixed grid.
Bayesian Optimization||Bayesian optimization uses a surrogate model and an acquisition rule to choose promising evaluations of an expensive objective. It balances exploring uncertainty against testing apparently strong candidates.
Learning Curve||A learning curve shows how a performance measure changes with training size or training progress. It can help diagnose data limitations and differences between training and validation behavior.
`,
`Multilayer Perceptron|MLP|A multilayer perceptron is a feedforward neural network with multiple fully connected layers and nonlinear activations. It can model nonlinear relationships between fixed-size input and output vectors.
Feedforward Network||A feedforward network passes information from inputs toward outputs without recurrent cycles. The same input produces an output through a sequence of layer computations.
Dense Layer||A dense layer connects every input feature to every output unit through learned weights. It usually applies a linear transformation and an optional activation.
Model Capacity||Model capacity describes the complexity of functions a model can represent. More capacity can capture richer patterns but does not by itself ensure useful generalization.
Receptive Field||A receptive field is the region of an input that can influence a particular unit. Stacking layers can enlarge it beyond the area covered by one filter.
Feature Map||A feature map is an array of activations produced by a learned transformation such as a convolution. Different channels can respond to different patterns.
Channel||A channel is one feature dimension within a structured input or activation array. An RGB image has three color channels, while a hidden layer can have many learned channels.
Dilated Convolution||Dilated convolution spaces filter elements apart while applying them to an input. It enlarges the receptive field without proportionally increasing the number of weights.
Depthwise Separable Convolution||Depthwise separable convolution separates per-channel spatial filtering from channel mixing. It can reduce computation and parameters compared with a standard convolution.
Transposed Convolution||Transposed convolution applies the transpose of the linear mapping associated with a convolution. It can learn to increase spatial resolution but is not generally an inverse convolution.
Global Average Pooling||Global average pooling averages each feature channel across all spatial positions. It converts a spatial feature map into a fixed-size vector.
Object Detection||Object detection identifies objects and estimates their locations in an image. Its output commonly includes class predictions and bounding boxes.
Image Segmentation||Image segmentation assigns labels to pixels or regions within an image. It provides more detailed spatial information than a single label for the entire image.
Bounding Box||A bounding box is a rectangle used to locate an object or region. Detection models predict its coordinates along with a class or confidence score.
Intersection over Union|IoU|Intersection over union divides the overlap of two regions by their combined area. It is commonly used to compare predicted and reference boxes or segmentation masks.
Non-Maximum Suppression|NMS|Non-maximum suppression removes overlapping detections according to their scores and an overlap rule. It helps reduce multiple predictions for the same object.
Data Augmentation||Data augmentation creates varied training examples through transformations intended to preserve relevant information. Appropriate transformations depend on the task and data.
Mixup||Mixup trains on weighted combinations of examples and their target labels. It can encourage smoother predictions between training observations.
Label Smoothing||Label smoothing replaces hard class targets with slightly less concentrated target distributions. It can discourage overly confident predictions during training.
Class Weighting||Class weighting gives examples different loss contributions according to their class. It can adjust training priorities when classes have different frequencies or error costs.
Focal Loss||Focal loss reduces the relative contribution of easily classified examples. It can focus learning on harder cases in problems with many easy negatives.
Dice Loss||Dice loss trains segmentation models using an objective based on overlap between predicted and reference regions. Its behavior depends on the exact formulation and treatment of classes.
Contrastive Learning||Contrastive learning learns representations by comparing related and unrelated examples. Its training objective encourages a useful structure in the representation space.
Triplet Loss||Triplet loss compares an anchor with a positive example and a negative example. It encourages the anchor to be closer to the positive by at least a specified margin.
Siamese Network||A Siamese network applies shared parameters to multiple inputs and compares the resulting representations. It is useful for matching, verification, and similarity tasks.
Latent Space||A latent space is an internal representation space learned or assumed by a model. Useful structure there can support generation, interpolation, and comparison.
Bottleneck Layer||A bottleneck layer constrains the size or information flow of an intermediate representation. It can encourage compression or reduce computational cost.
Skip Connection||A skip connection sends information past one or more intermediate layers. It can add, concatenate, or otherwise combine representations from different depths.
U-Net||U-Net combines a contracting encoder with an expanding decoder and connections between corresponding resolutions. It was designed for segmentation and is also used in generative models.
Vision Transformer|ViT|A vision transformer processes an image as a sequence of patch representations using transformer layers. Its design adapts attention-based modeling to visual inputs.
Patch Embedding||A patch embedding converts a small image region into a vector representation. Vision transformers use these vectors as sequence elements.
Graph Neural Network|GNN|A graph neural network learns representations using nodes, edges, and graph structure. It can predict properties of nodes, relationships, or whole graphs.
Message Passing||Message passing updates a graph representation by exchanging and aggregating information along edges. Repeated rounds let nodes incorporate information from farther away.
Graph Convolution||Graph convolution combines a node's features with information from its neighborhood under a graph-based rule. The exact operation depends on the network architecture.
Temporal Convolutional Network|TCN|A temporal convolutional network models sequences using convolutions across time. Causal and dilated filters can support long histories without using recurrent steps.
Teacher Forcing||Teacher forcing supplies the correct previous output to a sequence decoder during training. This can create a mismatch with generation, when the model must use its own earlier outputs.
Truncated Backpropagation Through Time|TBPTT|Truncated backpropagation through time limits gradient propagation to a portion of a recurrent sequence. It reduces memory and computation while restricting learned long-range credit assignment.
Gradient Accumulation||Gradient accumulation combines gradients from multiple mini-batches before applying an update. It can emulate a larger effective batch when memory is limited.
Mixed-Precision Training||Mixed-precision training uses different numerical formats for different computations or stored values. It can save memory and improve speed while requiring attention to numerical stability.
Loss Scaling||Loss scaling multiplies a loss before backpropagation and later rescales gradients. It helps prevent small gradients from underflowing in some low-precision training setups.
Gradient Checkpointing||Gradient checkpointing saves selected intermediate values and recomputes others during backpropagation. It trades additional computation for reduced memory use.
Learning Rate Schedule||A learning rate schedule changes the step size over training. Common choices reduce it gradually or adjust it in response to progress.
Learning Rate Warmup||Learning rate warmup begins with a small step size and increases it over an initial training period. It can help stabilize optimization at the start.
Cosine Annealing||Cosine annealing varies a learning rate along a cosine-shaped schedule. It commonly moves from a larger initial value toward a smaller final value.
Weight Decay||Weight decay shrinks parameter values during optimization. Its relationship to a squared-weight penalty depends on the optimizer and how decay is applied.
AdamW||AdamW is an Adam-style optimizer that decouples weight decay from the gradient-based update. This separates parameter shrinkage from Adam's adaptive gradient scaling.
Momentum||Momentum uses a running contribution from previous gradients to influence updates. It can accelerate progress in consistent directions and reduce oscillation.
Frozen Layer||A frozen layer keeps its parameters fixed during training. Freezing selected layers can reduce trainable parameters when adapting a pretrained network.
Model Pruning||Model pruning removes selected parameters, units, or connections. It aims to reduce model size or computation while retaining acceptable task performance.
Model Checkpoint||A model checkpoint stores parameter values and sometimes optimizer state at a training step. It supports resuming training, comparing runs, and deploying a chosen model.
`,
`Causal Language Modeling||Causal language modeling predicts a token using only earlier permitted tokens. This training setup supports generating a sequence from left to right.
Masked Language Modeling||Masked language modeling predicts hidden or replaced tokens using surrounding context. It is commonly used to learn representations with information from both sides of a position.
Encoder-Decoder Model||An encoder-decoder model transforms an input through an encoder and generates an output using a decoder. It is useful when the input and output sequences play different roles.
Cross-Attention||Cross-attention uses queries from one representation and keys and values from another. A decoder can use it to attend to an encoded input sequence.
Causal Mask||A causal mask prevents attention from accessing later sequence positions. It preserves the requirement that a next-token prediction use only available preceding context.
Rotary Positional Embedding|RoPE|Rotary positional embeddings apply position-dependent rotations to query and key vectors. These rotations let attention scores reflect relationships between token positions.
Grouped-Query Attention|GQA|Grouped-query attention lets several query heads share key and value heads. It reduces key-value storage compared with using separate keys and values for every query head.
Multi-Query Attention|MQA|Multi-query attention shares a single set of key and value heads among multiple query heads. This can reduce memory bandwidth and cache requirements during generation.
Key-Value Cache|KV Cache|A key-value cache stores attention keys and values from earlier tokens during generation. Reusing them avoids recomputing those representations at every decoding step.
Prefill||Prefill processes prompt tokens to create the initial representations and attention cache for generation. Long prompts can make this stage a significant part of request latency.
Decode Phase||The decode phase generates new tokens after the prompt has been processed. In autoregressive serving, each new token depends on the tokens generated before it.
Time to First Token|TTFT|Time to first token measures how long a request waits before its first output token arrives. It can include queuing, prompt processing, and other service overhead.
Token Throughput||Token throughput measures how many tokens a system processes or generates per unit of time. Comparisons require specifying the workload, batching, and measurement conditions.
Continuous Batching||Continuous batching updates a serving batch as individual generation requests finish or arrive. It can improve accelerator utilization when requests have different lengths.
Paged Attention||Paged attention manages attention-cache memory in blocks rather than requiring one contiguous allocation per sequence. This can reduce fragmentation and support flexible sharing of cached data.
Speculative Decoding||Speculative decoding proposes multiple tokens using a cheaper process and verifies them with a target model. Appropriate acceptance rules can preserve the target distribution while reducing generation cost.
Prefix Caching||Prefix caching reuses computations for prompt prefixes shared across requests. Reuse depends on matching compatible content and model settings.
Sliding-Window Attention||Sliding-window attention limits each token's direct attention to a nearby range of positions. It can reduce cost while limiting how distant information is accessed.
Long-Context Model||A long-context model supports processing relatively long token sequences. A larger allowed window does not guarantee reliable use of every detail within it.
Context Compression||Context compression shortens information before passing it to a model. Summarization or selection can reduce cost while risking loss of important details.
Prompt Template||A prompt template defines a reusable structure with slots for task-specific information. It helps applications format requests consistently.
Chat Template||A chat template converts messages and roles into the token sequence expected by a conversational model. Using a mismatched template can harm model behavior.
Special Token||A special token has a designated structural or control role in a model's vocabulary. Examples can mark boundaries, message roles, or the end of a sequence.
Byte-Pair Encoding|BPE|Byte-pair encoding constructs a vocabulary by repeatedly merging frequent adjacent units. Variants are used to split text into reusable subword or byte-based tokens.
SentencePiece||SentencePiece is a tokenizer toolkit that can learn subword models directly from raw text. It supports algorithms including unigram modeling and byte-pair encoding.
Perplexity||Perplexity summarizes how well a probabilistic model predicts an evaluated token sequence. Values are comparable only under compatible tokenization and evaluation conditions.
Beam Width||Beam width is the number of candidate partial sequences retained during beam search. Larger widths increase search cost and do not always improve response quality.
Repetition Penalty||A repetition penalty modifies generation scores to discourage reuse of tokens under a specified rule. Too much penalty can damage fluency or prevent necessary repetition.
Stop Sequence||A stop sequence tells a generation system when to end output after matching specified content. Exact matching and whether the sequence is returned depend on the implementation.
Structured Output||Structured output constrains or guides a model response toward a specified format or schema. Syntactic validity does not guarantee that the contained information is correct.
Constrained Decoding||Constrained decoding restricts allowable next tokens according to rules such as a grammar. It can enforce output structure while leaving semantic correctness unresolved.
JSON Schema||JSON Schema describes allowed structures and constraints for JSON data. AI applications can use it to specify tool arguments or expected response fields.
Dense Retrieval||Dense retrieval represents queries and documents as continuous vectors for matching. It can find related meanings even when the exact words differ.
Sparse Retrieval||Sparse retrieval matches queries and documents using representations with many zero entries. Traditional term-based search and some learned retrieval methods use this approach.
Hybrid Search||Hybrid search combines different retrieval signals, often lexical matching and vector similarity. Its effectiveness depends on how results are combined and evaluated.
BM25||BM25 ranks documents using term matches, term rarity, and document-length normalization. It is a common lexical baseline for text retrieval.
Cosine Similarity||Cosine similarity compares vectors by the angle between them rather than their overall magnitudes. It is often used to score embedding similarity.
Approximate Nearest Neighbor Search|ANN Search|Approximate nearest neighbor search finds nearby vectors while allowing some missed exact neighbors. It trades exactness for faster search over large collections.
Cross-Encoder||A cross-encoder jointly processes two inputs to score their relationship. It can produce strong relevance scores but is usually costlier than comparing separately computed embeddings.
Bi-Encoder||A bi-encoder separately encodes two inputs into vectors that can be compared. Precomputing document vectors makes it useful for efficient retrieval.
Query Expansion||Query expansion adds related wording or concepts to a search request. It can improve recall while also introducing irrelevant matches.
Metadata Filtering||Metadata filtering restricts retrieval using attributes such as date, source, or document type. Filters should be applied consistently with access controls and search requirements.
Retrieval Recall||Retrieval recall measures how many relevant items a search returns relative to the relevant items available. Its measured value depends on how relevance is labeled and how many results are considered.
Citation Attribution||Citation attribution links a generated claim to supporting source material. A citation should be checked for actual support rather than accepted merely because it is present.
Faithfulness||Faithfulness measures whether an explanation or generated answer accurately reflects its stated basis. In retrieval-based generation, it often concerns consistency with the supplied evidence.
Reward Model||A reward model assigns scores intended to represent preferences or desired behavior. Optimizing its score can expose weaknesses in what it has learned to measure.
Preference Dataset||A preference dataset contains judgments comparing candidate outputs or actions. These judgments can train reward models or preference-based objectives.
Synthetic Data||Synthetic data is generated rather than directly recorded from the target real-world process. It can expand training material but may reproduce errors and omit important variation.
Model Card||A model card documents a model's intended uses, evaluations, and limitations. Its usefulness depends on the completeness and accuracy of the reported information.
Red Teaming||Red teaming deliberately probes a system for failures, misuse paths, and harmful behavior. Results reveal tested weaknesses without proving that all possible failures have been found.
`,
];
