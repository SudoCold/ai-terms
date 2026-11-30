import { set2Subjects } from './set2.js';
// Set 1's original definitions and IDs are retained unchanged.
const fundamentals = `
Artificial Intelligence|AI|Artificial intelligence builds computer systems for tasks associated with human intelligence. These tasks include recognizing patterns, reasoning about choices, and understanding language.
Algorithm||An algorithm is a sequence of instructions for solving a problem or producing a result. An AI system can combine many algorithms to learn and make decisions.
Narrow AI||Narrow AI is designed for a limited task or set of tasks, such as translation. Success at one task does not imply an ability to handle every other task.
Artificial General Intelligence|AGI|Artificial general intelligence describes a proposed system with broad abilities to learn and solve problems across domains. There is no universally accepted test or precise definition of when a system qualifies.
Artificial Superintelligence|ASI|Artificial superintelligence is a hypothetical AI that exceeds human abilities across a broad range of intellectual tasks. It is a concept used in discussions about possible future systems.
Intelligent Agent||An intelligent agent observes an environment and chooses actions to pursue an objective. A navigation program can use traffic information to select a route.
Environment||An environment is the surrounding system an agent observes and acts within. It may be physical, such as a room, or digital, such as a game.
Rational Agent||A rational agent selects actions expected to perform well given its goals and available information. Rationality does not require perfect knowledge or guarantee success.
Autonomy||Autonomy is the ability to act with limited direct human control. Its degree depends on the decisions a system can make and the constraints placed on it.
State||A state represents the relevant conditions of a system at a particular moment. In a game, it can include piece positions and whose turn it is.
State Space||A state space is the collection of possible states considered by a problem-solving system. Searching it explores ways to move from an initial state toward a goal.
Search Algorithm||A search algorithm explores possible choices to find a goal or useful solution. Different methods balance solution quality against time and memory use.
Breadth-First Search|BFS|Breadth-first search explores states one level at a time, beginning near the initial state. It finds a path with the fewest steps when all steps have equal cost.
Depth-First Search|DFS|Depth-first search follows one branch as far as possible before trying another. It can use little memory but may miss shorter solutions or loop without cycle handling.
Heuristic||A heuristic is a practical estimate or rule that guides a search or decision. It can save effort without guaranteeing the best answer.
A-Star Search|A*|A-star search prioritizes paths using the cost already paid plus an estimated remaining cost. With appropriate assumptions and a suitable heuristic, it can find a least-cost path.
Knowledge Representation||Knowledge representation encodes facts, relationships, and rules for a computer to use. Common forms include logical statements, graphs, and structured records.
Knowledge Base||A knowledge base is an organized collection of information a system can consult. It can contain explicit facts and rules rather than knowledge learned in model weights.
Knowledge Graph||A knowledge graph represents entities and their relationships as a network. It can connect a person to a company through a works-for relationship.
Ontology||An ontology formally describes the types of things in a domain and how they relate. It helps systems interpret concepts consistently.
Symbolic AI||Symbolic AI uses explicit symbols, facts, and rules to represent knowledge and reason. A rule-based diagnostic tool is one example.
Expert System||An expert system uses encoded knowledge and reasoning rules to advise on a particular domain. Its usefulness depends on the quality and coverage of that expertise.
Rule-Based System||A rule-based system applies explicit conditions and actions, often expressed as if-then rules. Its behavior depends on the rules and how conflicts between them are resolved.
Inference Engine||An inference engine applies reasoning rules to known information to derive conclusions. It is a central component of many expert systems.
Forward Chaining||Forward chaining starts with known facts and repeatedly applies rules to discover new facts. It finds what follows from the evidence currently available.
Backward Chaining||Backward chaining starts with a proposed conclusion and seeks facts or rules that support it. It works backward from a goal to the information needed to establish it.
Deductive Reasoning||Deductive reasoning derives conclusions that must follow from the premises if the reasoning is valid. A reliable conclusion also requires true premises.
Inductive Reasoning||Inductive reasoning generalizes observations into a broader pattern. Its conclusions can be useful without being logically certain.
Abductive Reasoning||Abductive reasoning seeks a plausible explanation for observed evidence. It suggests what might explain the facts rather than proving that explanation is correct.
Fuzzy Logic||Fuzzy logic represents degrees of membership or truth rather than only true and false. It can model ideas like slightly warm without treating membership values as probabilities.
Constraint Satisfaction||Constraint satisfaction assigns values while obeying specified restrictions. Scheduling classes without room conflicts is a typical example.
Planning||Planning chooses a sequence of actions to achieve a goal. It accounts for which actions are possible and how they change the world.
Minimax||Minimax chooses a move assuming an opponent tries to make the outcome as unfavorable as possible. It is commonly used in two-player games with opposing objectives.
Alpha-Beta Pruning||Alpha-beta pruning skips branches of minimax search that cannot change the final choice. It can produce the same decision while examining fewer positions.
Natural Language Processing|NLP|Natural language processing develops methods for working with human language. Tasks include translation, information extraction, and language generation.
Computer Vision|CV|Computer vision extracts useful information from images and video. Applications include detecting objects and measuring changes in a scene.
Robotics||Robotics combines sensing, computation, and physical action in machines. AI can help a robot interpret its surroundings and select movements.
Speech Recognition|ASR|Speech recognition converts spoken audio into written text. Accents, background noise, and specialized vocabulary can affect accuracy.
Text-to-Speech|TTS|Text-to-speech converts written text into spoken audio. Systems may also control pronunciation, pace, and voice characteristics.
Turing Test||The Turing test asks whether a judge can distinguish a machine's conversational behavior from a human's. Passing a particular version does not establish consciousness or general competence.
AI Ethics||AI ethics studies how developing and using AI affects people and society. It considers fairness, privacy, accountability, and harm.
Algorithmic Bias||Algorithmic bias is a systematic pattern in a system's behavior that can disadvantage particular people or groups. It can arise from data, design choices, deployment conditions, or their interaction.
Fairness||Fairness concerns how a system distributes benefits and errors among people. Mathematical fairness criteria can conflict, so choosing one requires context.
Explainability||Explainability is the ability to provide understandable reasons or descriptions for a system's behavior. A convincing explanation does not necessarily reflect the model's actual computation.
Interpretability||Interpretability describes how directly people can understand a model's structure or behavior. A small decision tree is often easier to inspect than a large neural network.
AI Safety||AI safety studies how to prevent and reduce harmful AI behavior. It includes evaluating reliability, controlling actions, and handling unexpected situations.
AI Alignment||AI alignment concerns matching system objectives and behavior to intended human goals and constraints. Deciding which goals to pursue is itself part of the challenge.
Human-in-the-Loop|HITL|Human-in-the-loop systems involve people in decisions, review, or feedback. Their effectiveness depends on whether people have enough information, time, and authority to intervene.
Data Privacy||Data privacy concerns appropriate collection, use, sharing, and protection of information about people. AI can create privacy risks through training data, inputs, and outputs.
Automation||Automation uses technology to perform tasks with reduced manual effort. It can rely on fixed rules, learned models, or both.
`;

const machineLearning = `
Machine Learning|ML|Machine learning develops systems that learn patterns from examples to improve at a task. The learned model makes predictions or decisions on new inputs.
Supervised Learning||Supervised learning trains a model on inputs paired with desired outputs. Predicting a house price from records of previous sales is one example.
Unsupervised Learning||Unsupervised learning finds structure in data without provided target labels. It can reveal groups, unusual observations, or simpler representations.
Semi-Supervised Learning||Semi-supervised learning combines a limited amount of labeled data with more unlabeled data. It helps when inputs are easier to collect than labels.
Self-Supervised Learning||Self-supervised learning creates a training signal from the data itself. Predicting a missing part of an input is one way to learn useful representations.
Reinforcement Learning|RL|Reinforcement learning trains an agent through actions and rewards from an environment. The agent seeks a strategy that improves expected cumulative reward.
Classification||Classification predicts which category an input belongs to. Identifying whether an email is spam is a classification task.
Regression||Regression predicts a numeric value from an input. Estimating tomorrow's electricity demand is a regression task.
Clustering||Clustering groups observations using a chosen notion of similarity. Those groups do not necessarily match meaningful real-world categories.
Dimensionality Reduction||Dimensionality reduction represents data with fewer variables while retaining useful structure. It can simplify visualization, storage, or subsequent modeling.
Feature||A feature is an input variable or representation a model uses. A house-price model might use floor area and building age as features.
Label||A label is the target output associated with a training example. In image classification, it might be the name of the object shown.
Training Set||A training set contains examples used to fit a model's parameters. Its coverage and quality strongly affect what the model can learn.
Validation Set||A validation set helps compare model choices and tune settings during development. Repeated optimization against it can eventually overfit those examples too.
Test Set||A test set provides held-out evaluation after model development. Keeping it separate helps estimate performance on data the model was not selected to fit.
Cross-Validation||Cross-validation evaluates a modeling procedure across multiple training and validation splits. It helps assess sensitivity to a particular split.
Overfitting||Overfitting occurs when a model captures training details that do not generalize well. It may perform very well during training and poorly on new examples.
Underfitting||Underfitting occurs when a model fails to capture important patterns even in training data. Causes include insufficient capacity, unsuitable features, and inadequate training.
Generalization||Generalization is the ability to perform well on new examples from the relevant task. Training performance alone does not demonstrate it.
Bias-Variance Tradeoff||The bias-variance tradeoff balances overly restrictive assumptions against excessive sensitivity to training data. It is one useful way to reason about prediction error.
Hyperparameter||A hyperparameter is a setting chosen for a learning process or model structure. Examples include maximum tree depth and learning rate.
Parameter||A parameter is a value learned or fitted by a model. Regression coefficients and neural network weights are examples.
Loss Function||A loss function assigns a numerical penalty to model predictions. Training adjusts parameters to reduce that penalty over training examples.
Gradient Descent||Gradient descent updates parameters in a direction that locally decreases a differentiable objective. The learning rate controls each update's size.
Learning Rate||The learning rate scales parameter updates during optimization. Large values can destabilize training, while small values can make it slow.
Regularization||Regularization discourages unwanted complexity or behavior during training. It can improve generalization through penalties or other constraints.
Lasso Regression|L1|Lasso regression penalizes the absolute sizes of coefficients. It can shrink some coefficients to zero and thereby select features.
Ridge Regression|L2|Ridge regression penalizes squared coefficient sizes. It shrinks coefficients and can stabilize fitting when features are strongly correlated.
Linear Regression||Linear regression predicts a numeric target using a weighted sum of features and an intercept. Its simplicity can make relationships easier to inspect.
Logistic Regression||Logistic regression models class probabilities using a transformed linear score. Despite its name, it is commonly used for classification.
Decision Tree||A decision tree predicts by following a series of feature-based splits. Very deep trees can fit training data closely and generalize poorly.
Random Forest||A random forest combines many decision trees trained with randomness in their data and feature choices. Averaging or voting across them often reduces variance.
Gradient Boosting||Gradient boosting repeatedly adds models that reduce the current training objective. Later models correct shortcomings of the existing ensemble.
Support Vector Machine|SVM|A support vector machine learns a decision boundary with a large margin between classes. Kernels allow it to represent nonlinear boundaries.
K-Nearest Neighbors|KNN|K-nearest neighbors predicts from the labels or values of nearby training examples. Results depend heavily on the distance measure and feature scaling.
Naive Bayes||Naive Bayes applies Bayes' rule while treating features as conditionally independent given the class. It can work well even when that simplifying assumption is imperfect.
K-Means||K-means divides observations into a chosen number of clusters using nearby centroids. Its usual objective minimizes squared distances within clusters.
Principal Component Analysis|PCA|Principal component analysis finds orthogonal directions explaining decreasing amounts of variance. Keeping the leading directions provides a lower-dimensional linear representation.
Feature Engineering||Feature engineering creates or transforms inputs to help models learn useful patterns. It should use information actually available at prediction time.
Feature Scaling||Feature scaling adjusts numerical ranges or distributions of inputs. It is especially important for distance-based methods and many gradient-based optimizers.
Data Leakage||Data leakage occurs when modeling uses information unavailable at prediction time. It can make measured performance look much better than actual performance.
Class Imbalance||Class imbalance means some target classes occur much more often than others. Overall accuracy can then hide poor results on rare but important cases.
Confusion Matrix||A confusion matrix counts predictions against actual classes. Binary classification uses true positives, false positives, true negatives, and false negatives.
Accuracy||Accuracy is the fraction of evaluated predictions that are correct. It can mislead when classes are imbalanced or errors have different costs.
Precision||Precision is the fraction of predicted positives that are actually positive. High precision means relatively few false alarms among positive predictions.
Recall||Recall is the fraction of actual positives identified as positive. High recall means relatively few positive cases are missed.
F1 Score||The F1 score is the harmonic mean of precision and recall. It balances those two measures but does not account for true negatives.
ROC-AUC||ROC-AUC measures the area under a curve of true-positive versus false-positive rates across thresholds. It summarizes ranking performance rather than calibration or behavior at one threshold.
Mean Squared Error|MSE|Mean squared error averages squared differences between numeric predictions and actual values. Squaring makes large errors contribute disproportionately.
Concept Drift||Concept drift is a change over time in the relationship between inputs and the target. A model that once worked well may need reassessment as that relationship changes.
`;

const deepLearning = `
Deep Learning|DL|Deep learning uses neural networks with multiple processing layers to learn representations. It is widely used for images, audio, language, and other complex inputs.
Artificial Neural Network|ANN|An artificial neural network consists of connected computational units with learned parameters. Layers transform inputs into predictions or representations.
Neuron||A neuron combines inputs, often using weights and a bias, and applies a function. It is a mathematical abstraction rather than a detailed biological simulation.
Perceptron||A perceptron is an early binary classifier using a weighted input sum and threshold. A single perceptron can only separate classes with a linear boundary.
Weight||A weight controls the contribution of an input or connection in a neural network. Training adjusts weights to improve the objective.
Bias Term||A bias term is a learned offset added to a weighted sum. It shifts a unit's response independently of its input values.
Activation Function||An activation function transforms a unit's input into its output. Nonlinear activations let stacked layers model more than one linear transformation.
Rectified Linear Unit|ReLU|A rectified linear unit returns zero for negative inputs and leaves positive inputs unchanged. It is simple and widely used in hidden layers.
Sigmoid||Sigmoid maps a real number to a value between zero and one. It is often used to represent a binary class probability.
Softmax||Softmax transforms a vector of scores into positive values summing to one. These values often represent probabilities over mutually exclusive classes.
Hyperbolic Tangent|tanh|Hyperbolic tangent maps inputs to values between negative one and one. Its gradient can become very small for large input magnitudes.
Input Layer||An input layer receives a network's initial features or representations. Its shape depends on how the data is encoded.
Hidden Layer||A hidden layer transforms information between network input and output. Multiple layers can learn progressively different representations.
Output Layer||An output layer produces a network's final prediction or representation. Its size and activation depend on the task.
Forward Pass||A forward pass computes outputs using inputs and current parameters. During training, those outputs are used to calculate loss.
Backpropagation||Backpropagation applies the chain rule backward through a network to compute loss gradients. An optimizer uses those gradients to update parameters.
Automatic Differentiation|Autodiff|Automatic differentiation computes derivatives by applying differentiation rules to program operations. It produces derivatives up to numerical precision rather than estimating them with finite differences.
Computation Graph||A computation graph represents operations and their dependencies. Differentiation systems use it to propagate gradients through a calculation.
Epoch||An epoch is one complete pass through a training dataset under the chosen sampling setup. Training commonly runs for several epochs.
Batch||A batch is a group of examples processed together. Batch size affects memory use, throughput, and the behavior of gradient estimates.
Mini-Batch Gradient Descent||Mini-batch gradient descent estimates each update's gradient from a subset of training examples. It balances efficiency with variability in the updates.
Stochastic Gradient Descent|SGD|Stochastic gradient descent updates parameters using gradients estimated from sampled examples. In practice, the name often includes updates based on mini-batches.
Adam Optimizer|Adam|Adam adapts updates using moving averages of gradients and squared gradients. Its behavior depends on settings including learning rate and numerical stabilization.
Dropout||Dropout randomly disables selected activations during training. It discourages reliance on particular units and can improve generalization.
Batch Normalization||Batch normalization normalizes activations using batch statistics during training, then applies learned scaling and shifting. Inference typically uses stored running statistics.
Layer Normalization||Layer normalization normalizes selected features within each example rather than across a batch. It is commonly used in transformers.
Vanishing Gradient||A vanishing gradient becomes very small as it passes through a network. This can make earlier layers learn slowly.
Exploding Gradient||An exploding gradient grows excessively large during training. It can produce unstable updates or numerical failures.
Gradient Clipping||Gradient clipping limits gradient magnitude before an update. It controls unusually large updates without guaranteeing stable training.
Weight Initialization||Weight initialization sets parameter values before training. Suitable initial scales help signals and gradients propagate through a network.
Convolutional Neural Network|CNN|A convolutional neural network applies learned filters across local regions with shared weights. It is especially useful for images and other inputs with local patterns.
Convolution||A convolutional layer slides learned filters across an input to produce feature maps. Many libraries implement the closely related cross-correlation operation under this name.
Kernel||A kernel in a convolutional network is a small array of learned filter weights. It detects local patterns at different input positions.
Pooling||Pooling summarizes local feature-map regions using operations such as maximum or average. It can reduce spatial size and sensitivity to small shifts.
Stride||Stride is how many input positions a convolution or pooling operation moves per step. Larger strides generally produce smaller outputs.
Padding||Padding adds values around input boundaries before an operation such as convolution. It affects output size and how edges are processed.
Recurrent Neural Network|RNN|A recurrent neural network processes sequences using a hidden state passed between steps. Basic versions can struggle with long-range dependencies.
Long Short-Term Memory|LSTM|Long short-term memory uses gates and a cell state to regulate information flow in a recurrent network. It was designed to ease learning of longer dependencies.
Gated Recurrent Unit|GRU|A gated recurrent unit uses gates to control hidden-state updates. It provides a simpler recurrent design than a typical LSTM.
Bidirectional Network||A bidirectional network processes a sequence forward and backward. Its use of later context means it does not directly suit every real-time or causal task.
Encoder||An encoder transforms input into representations for later components. It can produce a summary vector or a representation for each position.
Decoder||A decoder produces output from a representation or previously generated elements. Some decoders generate a sequence one step at a time.
Autoencoder||An autoencoder learns to reconstruct input through an intermediate representation. A bottleneck or other constraint encourages it to capture useful structure.
Variational Autoencoder|VAE|A variational autoencoder learns a probabilistic latent representation and a decoder for generation. Its objective balances reconstruction against a distribution constraint.
Generative Adversarial Network|GAN|A generative adversarial network trains a generator against a discriminator that distinguishes generated from real examples. The competition can produce realistic samples but complicate training.
Residual Connection||A residual connection adds an earlier representation to a later transformation. This creates a direct information and gradient path that helps train deep networks.
Transfer Learning||Transfer learning reuses knowledge from one task or dataset for another. A pretrained image network can be adapted to a smaller specialized dataset.
Early Stopping||Early stopping ends training when a monitored criterion stops improving under a chosen rule. It can reduce overfitting and unnecessary computation.
Cross-Entropy Loss||Cross-entropy loss penalizes predicted distributions that assign low probability to target outcomes. It commonly trains classifiers and language models.
Tensor||A tensor is a multidimensional array representing data or parameters. Scalars, vectors, and matrices have zero, one, and two dimensions respectively.
`;

const modernAI = `
Large Language Model|LLM|A large language model is trained on substantial language data to model or generate text. Its fluent responses can still contain errors and unsupported claims.
Foundation Model||A foundation model is trained on broad data for adaptation to many downstream tasks. It may process text, images, audio, or several input types.
Generative AI|GenAI|Generative AI produces content such as text, images, audio, or code from learned patterns. Output reflects training and the conditions supplied at generation time.
Transformer||A transformer is a neural architecture built around attention and other processing layers. It models relationships between positions without requiring an RNN's sequential recurrence.
Attention||Attention computes weighted combinations of representations according to their relevance to a query. It lets a model select useful information from different positions.
Self-Attention||Self-attention relates positions within the same sequence. Each representation is updated using information from other allowed positions.
Multi-Head Attention||Multi-head attention runs several attention operations using different learned projections. Combined outputs represent multiple types of relationships.
Positional Encoding||Positional encoding supplies order or relative-position information to a model. It helps attention-based models distinguish the same tokens arranged differently.
Token||A token is an input or output unit processed by a language model. It may be a word, word fragment, punctuation, or another symbol depending on the tokenizer.
Tokenization||Tokenization converts content into discrete units and their identifiers. Its design affects sequence length and how information is represented.
Embedding||An embedding is a learned numeric vector representing a token, passage, image, or other item. Vector similarity can reflect useful relationships between items.
Context Window||A context window limits the tokenized information a model can consider in a request or sequence. Input and generated-token accounting depends on the system.
Prompt||A prompt is input supplied to guide a model's response. It can contain instructions, examples, conversation history, and reference material.
Prompt Engineering||Prompt engineering designs and tests inputs to improve model behavior. Clear prompts help but do not guarantee correct results.
System Prompt||A system prompt provides high-level instructions or context within an application. Its authority relative to other instructions depends on the model and interface.
Zero-Shot Prompting||Zero-shot prompting requests a task without including demonstrations of it in the prompt. The model relies on prior training and the supplied instructions.
Few-Shot Prompting||Few-shot prompting includes a small number of examples showing a desired task or format. These guide the response without necessarily changing model weights.
Chain-of-Thought Prompting|CoT|Chain-of-thought prompting encourages intermediate reasoning steps before an answer. Visible reasoning can be mistaken or unfaithful and is not proof of correctness.
In-Context Learning|ICL|In-context learning adapts model responses using information or examples in the current context. It does not ordinarily update model parameters.
Pretraining||Pretraining is an initial learning stage that builds broad capabilities from a large dataset. Further training can specialize the model for particular purposes.
Fine-Tuning||Fine-tuning continues training an existing model on additional data for a particular purpose. It changes parameters rather than simply adding prompt instructions.
Instruction Tuning||Instruction tuning trains on instructions paired with suitable responses. It aims to improve the ability to follow requests.
Reinforcement Learning from Human Feedback|RLHF|Reinforcement learning from human feedback uses human judgments to shape behavior through reinforcement learning. A learned reward model often converts preferences into a training signal.
Direct Preference Optimization|DPO|Direct preference optimization trains on preferred and dispreferred response pairs. It uses a preference objective without a separate reinforcement-learning rollout loop.
Low-Rank Adaptation|LoRA|Low-rank adaptation learns small low-rank update matrices while keeping selected original weights fixed. It can greatly reduce the number of trainable parameters.
Quantization||Quantization represents values using a smaller or more limited set of numbers. It can save memory and improve efficiency, sometimes with reduced output quality.
Knowledge Distillation||Knowledge distillation trains a student using outputs or signals from a teacher model. It often aims to preserve useful behavior in a smaller model.
Retrieval-Augmented Generation|RAG|Retrieval-augmented generation fetches information and supplies it as context for generation. It can improve grounding, but retrieval errors and unsupported outputs remain possible.
Vector Database||A vector database stores embeddings and supports finding nearby vectors. It often retrieves semantically related documents or items.
Semantic Search||Semantic search retrieves information using representations of meaning rather than only exact word matches. Quality depends on the representation, index, and retrieval method.
Chunking||Chunking divides larger documents into smaller pieces for indexing or processing. Chunk size and overlap influence retrieval and preservation of context.
Reranking||Reranking scores retrieved candidates to improve their order. A more expensive relevance model can follow a faster initial search.
Grounding||Grounding connects responses to provided evidence, data, or an environment. A response should be checked against that evidence rather than judged only by fluency.
Hallucination||A hallucination is generated content that is false or unsupported yet appears plausible. Examples include invented facts, quotations, citations, and document details.
Temperature||Temperature rescales output scores before sampling to change how concentrated probabilities are. Lower values generally make sampling more predictable without ensuring correctness.
Top-K Sampling||Top-k sampling limits next-token candidates to the k highest-scoring options. It then samples from the restricted distribution.
Top-P Sampling||Top-p sampling keeps a high-probability token set whose cumulative probability reaches a chosen threshold. The number of candidates varies with the distribution.
Greedy Decoding||Greedy decoding selects the highest-probability next token at every step. It does not guarantee the most likely complete sequence or best answer.
Beam Search||Beam search retains several promising partial sequences during generation. It approximates sequence search but can favor repetitive or unsuitable open-ended responses.
Autoregressive Model||An autoregressive model predicts each element using preceding elements. Many text generators produce tokens one at a time this way.
Diffusion Model||A diffusion model learns to reverse a process that gradually corrupts data with noise. Generation typically begins with noise and applies repeated denoising steps.
Multimodal Model||A multimodal model processes or generates several types of data, such as text and images. Supported combinations depend on architecture and training.
Mixture of Experts|MoE|A mixture-of-experts model routes inputs to selected specialized network components. Activating only some experts increases total capacity without using every parameter for every token.
AI Agent||An AI agent uses a model to choose actions and pursue a task across multiple steps. It can call tools, inspect results, and revise its approach within defined limits.
Tool Calling||Tool calling lets a model request a structured operation such as a calculation or lookup. The surrounding application validates and executes it, then returns the result.
Prompt Injection||Prompt injection tries to make a model follow unintended instructions embedded in input or retrieved content. Treating outside content as untrusted data helps limit the risk.
Jailbreak||A jailbreak attempts to bypass intended behavioral restrictions. Success depends on the system and does not imply a general defeat of all protections.
Guardrails||Guardrails are checks and controls around inputs, actions, or outputs. They can reduce unwanted behavior but need evaluation and offer no absolute guarantee.
Model Evaluation||Model evaluation measures behavior using chosen tasks, datasets, and criteria. Useful evaluation reflects intended use and looks beyond a single benchmark score.
Inference||Inference runs a trained model to produce outputs from new inputs. Resource requirements depend on model size, input length, hardware, and generation settings.
`;

export const categories = ['Artificial Intelligence Fundamentals', 'Machine Learning', 'Deep Learning and Neural Networks', 'Modern AI and LLM Terminology'];
export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function parse(text, category, set) {
  return text.trim().split('\n').map(line => {
    const [name, abbreviation, definition] = line.split('|');
    return { id: slugify(name), name, abbreviation, definition, category, set };
  });
}
export const sets = [{ id: 'set-1', name: 'Set 1', subtitle: 'The original collection' }, { id: 'set-2', name: 'Set 2', subtitle: 'Keep exploring' }];
export const terms = [
  ...[fundamentals, machineLearning, deepLearning, modernAI].flatMap((text, i) => parse(text, categories[i], 'set-1')),
  ...set2Subjects.flatMap((text, i) => parse(text, categories[i], 'set-2')),
].sort((a, b) => a.name.localeCompare(b.name));
export const termsForSet = set => terms.filter(term => term.set === set);
export function normalize(value) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
export function filterTerms({ query = '', category = 'All', letter = 'All', ids = null, set = null } = {}) {
  const needle = normalize(query);
  const pool = terms.filter(term => (!set || term.set === set) && (category === 'All' || term.category === category) &&
    (letter === 'All' || term.name[0].toUpperCase() === letter) && (!ids || ids.includes(term.id)));
  const exactAbbreviation = needle && pool.some(term => term.abbreviation && normalize(term.abbreviation) === needle);
  return pool.filter(term => !needle || (exactAbbreviation ? normalize(term.abbreviation) === needle :
    normalize(`${term.name} ${term.abbreviation}`).includes(needle)));
}
export function dailyTerm(date = new Date(), set = 'set-1') {
  const seed = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const pool = termsForSet(set);
  return pool[seed % pool.length];
}
