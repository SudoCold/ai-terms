import { set2Subjects } from './set2.js';
// Kid-friendly definitions; original term names and IDs stay stable for saved progress.
const fundamentals = `
Artificial Intelligence|AI|AI is computer technology that can do tasks such as spotting patterns, answering questions, or recognizing pictures. Think of a computer helper that learns useful skills from examples or follows rules.
Algorithm||An algorithm is a list of steps for getting something done. It is like a recipe that tells a computer what to do and in what order.
Narrow AI||Narrow AI is built to do a particular job, such as translating words or recognizing faces. Being good at that job does not mean it can do every other job.
Artificial General Intelligence|AGI|AGI is the idea of an AI that could learn and solve many different kinds of problems. People do not agree on one exact test for deciding when an AI would count as AGI.
Artificial Superintelligence|ASI|Artificial superintelligence is an imagined AI that would be better than people at a wide range of thinking tasks. People discuss it when considering what future AI might be like.
Intelligent Agent||An intelligent agent takes in information and chooses actions to work toward a goal. A route planner does this when it checks traffic and picks a way home.
Environment||An environment is the world around an agent that it can notice and act in. For a robot it might be a room, while for a game character it might be a game world.
Rational Agent||A rational agent chooses the action it expects will best help it reach its goal. It uses the information it has, so even a sensible choice can turn out badly.
Autonomy||Autonomy means a system can do some things without a person guiding every step. A robot vacuum has some autonomy when it finds its way around a room.
State||A state is a snapshot of what matters about a situation right now. In chess, it includes where the pieces are and whose turn comes next.
State Space||A state space is all the possible situations a system might consider. In a board game, it is like a giant collection of possible board arrangements.
Search Algorithm||A search algorithm follows steps to look through possible answers or routes. It is like trying different paths through a maze until you find a way out.
Breadth-First Search|BFS|Breadth-first search checks all choices one step away before checking choices two steps away. When every step costs the same, it finds a route with the fewest steps.
Depth-First Search|DFS|Depth-first search follows one path as far as it can before going back to try another. It is like exploring one maze corridor fully, even if a shorter exit is elsewhere.
Heuristic||A heuristic is a useful clue or rule of thumb that helps you choose what to try. It can save time, but it does not promise the best answer.
A-Star Search|A*|A-star search chooses routes by adding the cost so far to a guess of the cost still ahead. With the right kind of guess and search rules, it can find the cheapest route.
Knowledge Representation||Knowledge representation is a way to write down information so a computer can use it. It might describe that a robin is a bird and that birds have wings.
Knowledge Base||A knowledge base is an organized collection of facts or rules a computer can look up. Think of it as a reference notebook for answering questions.
Knowledge Graph||A knowledge graph connects things with links that explain how they are related. It could link a person to a school with a line meaning attends.
Ontology||An ontology is a carefully organized guide to the kinds of things in a topic and their relationships. For animals, it might say that cats are mammals and mammals are animals.
Symbolic AI||Symbolic AI works with written facts, symbols, and rules to solve problems. It is like following clues in a rule book instead of learning only from examples.
Expert System||An expert system uses facts and rules collected from people who know a subject well. It is like a computer advice book for one area, and missing rules can limit its answers.
Rule-Based System||A rule-based system follows instructions that say what to do when certain conditions are met. A simple rule might say that if the room is too hot, turn on the fan.
Inference Engine||An inference engine uses known facts and rules to work out new conclusions. If it knows that all birds are animals and a robin is a bird, it can conclude that a robin is an animal.
Forward Chaining||Forward chaining starts with facts and follows rules to see what else must be true. It is like starting with puzzle pieces and building toward the picture.
Backward Chaining||Backward chaining starts with a question or possible answer and looks for facts that support it. It is like asking whether the grass is wet, then checking whether it rained.
Deductive Reasoning||Deductive reasoning uses rules to reach a conclusion that must be true if the starting facts are true. If every marble in a bag is blue, a marble from that bag must be blue.
Inductive Reasoning||Inductive reasoning uses examples to guess a broader pattern. Seeing many dogs enjoy walks might suggest that dogs usually enjoy walks, but it does not prove every dog does.
Abductive Reasoning||Abductive reasoning looks for a likely explanation for what you notice. If the floor is wet, you might guess someone spilled water, even though another explanation is possible.
Fuzzy Logic||Fuzzy logic lets something fit a description partly instead of only completely or not at all. It can describe water as somewhat warm, rather than forcing a choice between hot and cold.
Constraint Satisfaction||Constraint satisfaction means finding an answer that obeys all the required rules. Making a school timetable with no teacher in two rooms at once is one example.
Planning||Planning means choosing a set of actions that can lead to a goal. A robot might plan to move a chair before rolling through a blocked doorway.
Minimax||Minimax picks a game move by imagining that the other player will respond as strongly as possible. It chooses the move with the best worst-case result among the moves it checks.
Alpha-Beta Pruning||Alpha-beta pruning helps a game-playing computer skip choices that cannot change its final decision. It is a shortcut that keeps the same minimax answer while checking fewer moves.
Natural Language Processing|NLP|Natural language processing helps computers work with the languages people speak and write. Translating a sentence or finding names in a story are examples.
Computer Vision|CV|Computer vision helps computers find useful information in pictures and videos. It can help spot a cat in a photo or a pedestrian near a road.
Robotics||Robotics is about building machines that sense their surroundings and take physical actions. A robot might use a camera to find a toy and an arm to pick it up.
Speech Recognition|ASR|Speech recognition turns spoken words into written text. It is what lets a device write down your message when you speak, though noise can cause mistakes.
Text-to-Speech|TTS|Text-to-speech turns written words into a voice you can hear. It can read a story aloud or speak the directions from a map app.
Turing Test||The Turing test asks whether a person chatting with a hidden partner can tell a computer from a human. Sounding human in that chat does not prove the computer has feelings or understands everything.
AI Ethics||AI ethics asks how to build and use AI in ways that treat people well. It includes questions about fairness, privacy, responsibility, and avoiding harm.
Algorithmic Bias||Algorithmic bias happens when a computer system has a pattern of treating some people unfairly. It can come from the examples it learns from or the way people build and use it.
Fairness||Fairness asks whether a system treats different people and groups in an acceptable way. Different ideas of fairness can clash, so people must think about the situation.
Explainability||Explainability means being able to give people an understandable reason for an AI result. A reason that sounds good still needs checking to see whether it matches what the system actually did.
Interpretability||Interpretability means how easily people can understand how a model works. A small tree of yes-or-no questions is usually easier to follow than a huge network of calculations.
AI Safety||AI safety is about finding ways to prevent AI from causing harm. It includes testing mistakes, limiting risky actions, and preparing for unexpected situations.
AI Alignment||AI alignment means trying to make an AI's goals and actions match what people intend. People also need to decide whose wishes matter and what limits the AI should follow.
Human-in-the-Loop|HITL|Human-in-the-loop means a person takes part in checking, guiding, or approving a system's work. The person needs enough information and time to catch problems and make a difference.
Data Privacy||Data privacy means handling personal information carefully and respecting how it is used or shared. For AI, that includes the information used to train it and the details people type into it.
Automation||Automation means using technology to do tasks with less work from a person. A timer that turns lights on each evening is a simple example.
`;

const machineLearning = `
Machine Learning|ML|Machine learning teaches computers to find patterns in examples instead of giving them a rule for every case. A model can study pictures of cats and then try to recognize a new cat picture.
Supervised Learning||Supervised learning teaches a model with examples that include the correct answers. It is like practicing with picture cards that already say cat or dog.
Unsupervised Learning||Unsupervised learning looks for patterns in examples without being given the answers. It might sort a box of mixed toys into groups based on how similar they look.
Semi-Supervised Learning||Semi-supervised learning uses a few examples with answers and many examples without answers. It is useful when collecting pictures is easy but naming everything in them takes time.
Self-Supervised Learning||Self-supervised learning makes practice questions from the data itself. A model might hide a word in a sentence and learn by trying to fill it in.
Reinforcement Learning|RL|Reinforcement learning teaches an agent through actions and reward scores. Like learning a game, it tries to find choices that lead to more reward over time.
Classification||Classification means choosing which group something belongs to. A computer might classify a message as spam or a picture as showing a cat.
Regression||Regression means predicting a number rather than picking a category. Guessing tomorrow's temperature from past weather is one example.
Clustering||Clustering means putting similar examples into groups without being told the group names first. It is like sorting buttons by appearance, though the groups may not match what a person expects.
Dimensionality Reduction||Dimensionality reduction turns many details about something into a smaller set of useful details. It is like making a simpler map that keeps the parts you need.
Feature||A feature is one piece of information a model uses to make a prediction. To guess a house price, useful features might include its size and number of rooms.
Label||A label is the answer attached to an example used for learning. A photo of a puppy might have the label dog.
Training Set||A training set is the collection of examples a model practices on. Like a practice book, it shapes what the model gets a chance to learn.
Validation Set||A validation set is a separate collection of examples used to choose settings while building a model. It is like a practice quiz that helps decide what to improve before the final test.
Test Set||A test set checks a finished model on examples kept out of training and model selection. It is like a final exam with questions the student has not practiced on.
Cross-Validation||Cross-validation divides examples into groups and takes turns using each group for checking. It is like giving several practice quizzes so one lucky quiz does not decide the result.
Overfitting||Overfitting happens when a model memorizes practice examples too closely and struggles with new ones. It is like memorizing a worksheet's answers without learning how to solve similar questions.
Underfitting||Underfitting happens when a model has not learned enough of the important patterns. It is like using only the rule has legs to tell cats from chairs.
Generalization||Generalization means using what was learned to do well on new examples. A model that learns from some dog pictures should also recognize dogs in pictures it has never seen.
Bias-Variance Tradeoff||The bias-variance tradeoff balances a model being too simple against depending too much on its practice examples. One misses important patterns, while the other can chase tiny details that do not help with new cases.
Hyperparameter||A hyperparameter is a setting people choose to guide how a model learns or is built. It is like choosing practice time or difficulty before a lesson begins.
Parameter||A parameter is a number inside a model that is adjusted during learning. Think of it as a little dial that helps control the model's answer.
Loss Function||A loss function gives a number that measures how wrong a model's prediction is. Training tries to adjust the model so this mistake score gets smaller.
Gradient Descent||Gradient descent improves a model by taking small steps in a direction that lowers its mistake score. It is like walking downhill, using the slope under your feet as a guide.
Learning Rate||The learning rate controls how big a model's adjustment steps are during training. Steps that are too big can overshoot, while tiny steps can make learning slow.
Regularization||Regularization adds limits or penalties that encourage a model to learn patterns that also work on new examples. It is like asking for a simple rule instead of a complicated list of memorized answers.
Lasso Regression|L1|Lasso regression predicts numbers while pushing the model's input weights toward zero. Some weights can become exactly zero, so the model stops using those inputs.
Ridge Regression|L2|Ridge regression predicts numbers while discouraging very large input weights. It is like keeping the model's dials from turning too far based on its practice examples.
Linear Regression||Linear regression predicts a number by adding up input values multiplied by learned weights, plus a starting amount. With just one input, its predictions form a straight line.
Logistic Regression||Logistic regression estimates the chance that something belongs to a category. Despite the name, it is often used for choices like spam or not spam.
Decision Tree||A decision tree makes a prediction by following a series of questions about the input. It is like a guessing game that asks whether an animal has wings and then whether it can fly.
Random Forest||A random forest combines answers from many decision trees built with different random choices. It is like asking a group of slightly different question-asking helpers to vote.
Gradient Boosting||Gradient boosting builds a team of models one after another. Each new helper tries to reduce mistakes made by the team so far.
Support Vector Machine|SVM|A support vector machine looks for a dividing boundary with a wide gap between groups of examples. It is like drawing a line between red and blue marbles while leaving room on both sides.
K-Nearest Neighbors|KNN|K-nearest neighbors predicts an answer by checking the most similar examples it already knows. It is like guessing a mystery fruit by comparing it with a few nearby fruits on a chart.
Naive Bayes||Naive Bayes combines clues to estimate which category an example belongs to. It simplifies the calculation by treating clues as independent within each category, even when they are not.
K-Means||K-means sorts examples into a chosen number of groups around group centers. It repeatedly moves the centers and assigns each example to its nearest center.
Principal Component Analysis|PCA|PCA combines many measurements into new directions that capture the biggest differences between examples. Keeping just a few directions makes the data simpler, but some detail is lost.
Feature Engineering||Feature engineering means creating useful clues from raw information for a model. A date of birth could become age, which may be easier for a model to use.
Feature Scaling||Feature scaling puts number-based inputs on more comparable scales. It helps stop a measurement like distance in meters from overpowering one written as a small decimal.
Data Leakage||Data leakage happens when a model gets clues during training or checking that it would not have in real use. It is like accidentally letting a student see the answer sheet before an exam.
Class Imbalance||Class imbalance means some answer categories have far more examples than others. If almost every photo shows a dog, a model might ignore the few cat photos and still seem accurate.
Confusion Matrix||A confusion matrix is a table comparing a model's guesses with the correct categories. It shows which answers the model gets right and which groups it mixes up.
Accuracy||Accuracy is the share of predictions that are correct. Getting nine out of ten right means ninety percent accuracy, but it matters which mistake was made.
Precision||Precision asks how many things a model marked as positive really were positive. If it flags ten messages as spam and eight are spam, its precision is eight out of ten.
Recall||Recall asks how many of the actual positive cases a model managed to find. If ten messages are spam and it catches eight, its recall is eight out of ten.
F1 Score||The F1 score combines precision and recall into one score that is high only when both are strong. It helps check whether a model both catches the right cases and avoids too many false alarms.
ROC-AUC||ROC-AUC scores how well a model puts positive cases above negative cases as the cutoff changes. A higher score usually means better ranking, but it does not pick the best cutoff for you.
Mean Squared Error|MSE|Mean squared error measures number-prediction mistakes by squaring each error and taking the average. Squaring makes one very large mistake count more than several small ones.
Concept Drift||Concept drift happens when the link between clues and correct answers changes over time. A spam detector may need new training when unwanted messages start using different tricks.
`;

const deepLearning = `
Deep Learning|DL|Deep learning uses many connected layers of calculations to learn patterns from examples. Early layers might notice simple shapes in a picture, while later layers combine them into more complex patterns.
Artificial Neural Network|ANN|An artificial neural network is a computer model made of connected units that work with numbers. It learns by adjusting its connections so inputs lead to more useful answers.
Neuron||A neuron is a small calculating unit inside an artificial neural network. It combines incoming numbers and turns them into an output, rather than working exactly like a brain cell.
Perceptron||A perceptron is a simple model that adds up weighted clues and makes a yes-or-no choice. Its dividing rule is straight, so one perceptron cannot solve every kind of sorting problem.
Weight||A weight is a number that controls how much one input affects a neural network's calculation. Learning changes these numbers, like adjusting the volume of different clues.
Bias Term||A bias term is an extra learned number added to a unit's calculation. It is like shifting the starting point on a scale before considering the input.
Activation Function||An activation function is a rule that changes a unit's combined input into its output. Many of these rules add bends that help a network learn more complicated patterns.
Rectified Linear Unit|ReLU|ReLU is a simple rule that turns negative numbers into zero and keeps positive numbers as they are. Neural networks often use it between layers of calculations.
Sigmoid||Sigmoid squeezes a number into a value between zero and one. A model can use it to represent a chance, such as how likely a picture is to show a dog.
Softmax||Softmax turns a list of scores into positive shares that add up to one. A model might use those shares as its estimated chances for cat, dog, or bird.
Hyperbolic Tangent|tanh|Hyperbolic tangent squeezes numbers into a range between negative one and one. Very large positive or negative inputs barely change its output, which can slow learning.
Input Layer||The input layer is where information first enters a neural network. For a picture, it might receive numbers describing the colors of the pixels.
Hidden Layer||A hidden layer is a middle layer of calculations between a network's input and answer. It changes the information into patterns the next layer can use.
Output Layer||The output layer produces a neural network's final result. It might give a predicted temperature or scores for different kinds of animals.
Forward Pass||A forward pass sends information through a model to calculate an answer. During training, that answer is compared with the correct one to measure the mistake.
Backpropagation||Backpropagation works backward through a network to calculate how its adjustable numbers affect the mistake score. A learning method uses those calculations to decide what to change.
Automatic Differentiation|Autodiff|Automatic differentiation lets a computer work out how small input changes affect a calculation's result. It follows math rules through each step, helping models learn which adjustments to make.
Computation Graph||A computation graph is a map of calculation steps and how they connect. It is like a flowchart showing which numbers are needed to produce the next numbers.
Epoch||An epoch is one full pass through the training examples. A model often goes through many epochs, like rereading a practice book several times.
Batch||A batch is a group of examples a model processes together. It is like working through a handful of practice cards at a time instead of the whole box.
Mini-Batch Gradient Descent||Mini-batch gradient descent adjusts a model using a small group of examples at each step. It is like checking a few practice answers before deciding what to improve next.
Stochastic Gradient Descent|SGD|Stochastic gradient descent adjusts a model using randomly selected training examples. Each step uses an imperfect clue about improvement, but many steps can help the model learn.
Adam Optimizer|Adam|Adam is a method for adjusting a model's numbers during learning. It remembers recent adjustment signals and their sizes to help choose a step for each number.
Dropout||Dropout temporarily switches off randomly chosen parts of a neural network during training. It is like having teammates take turns sitting out so the team does not depend on just one helper.
Batch Normalization||Batch normalization uses numbers from a training batch to put a layer's values on a steadier scale. When the trained model is used, it usually relies on saved averages instead.
Layer Normalization||Layer normalization puts a group of values within one example on a more consistent scale. It is like adjusting the levels within one sound recording rather than comparing several recordings.
Vanishing Gradient||A vanishing gradient is a learning signal that becomes extremely small as it travels backward through a network. Earlier layers then get only a tiny hint about what to change.
Exploding Gradient||An exploding gradient is a learning signal that becomes far too large. It can make a model take wild adjustment steps and disrupt training.
Gradient Clipping||Gradient clipping limits learning signals when they get too large. It is like putting a speed limit on adjustments to help avoid wild jumps.
Weight Initialization||Weight initialization chooses a network's starting connection values before learning begins. Good starting sizes help information and learning signals move through the network.
Convolutional Neural Network|CNN|A convolutional neural network learns small pattern finders that scan across an input. In pictures, these can help find edges, shapes, and eventually objects.
Convolution||In image networks, convolution slides a small pattern finder across a picture and calculates a score at each spot. Using the same finder in many places helps detect a pattern wherever it appears.
Kernel||A kernel is the small grid of numbers a convolution uses to look for a pattern. As it slides across a picture, it might respond strongly to an edge or a line.
Pooling||Pooling shrinks a grid of values by summarizing small regions. It might keep the biggest value in each region, like keeping the strongest clue from each patch of a picture.
Stride||Stride tells a filter how many places to move between calculations. A stride of two checks every other position and usually makes a smaller output grid.
Padding||Padding adds extra values around the edge of an input before a calculation. It gives a sliding filter room to work near the edges and helps control the output size.
Recurrent Neural Network|RNN|A recurrent neural network processes a sequence while passing a changing memory from one step to the next. It can use earlier words to help process a later word, though long sequences can be difficult.
Long Short-Term Memory|LSTM|LSTM is a kind of sequence network with controls for keeping, changing, and forgetting information. These controls help useful clues survive across more steps.
Gated Recurrent Unit|GRU|A GRU is a sequence network that uses gates to control what information it keeps or replaces. Think of the gates as controls on a small memory notebook.
Bidirectional Network||A bidirectional network processes a sequence in both directions so it can use clues from before and after a position. That helps with complete sentences, but it needs later information to be available.
Encoder||An encoder turns an input into a set of numbers that another part of a model can use. It is like making useful notes from a picture or sentence.
Decoder||A decoder uses a model's internal information to produce an output. It might turn number-based notes into a sentence, sometimes one piece at a time.
Autoencoder||An autoencoder learns to rebuild its input after turning it into an internal code. Giving it a small code space or another challenge encourages it to learn useful patterns.
Variational Autoencoder|VAE|A variational autoencoder learns ranges of possible internal codes and uses them to rebuild examples. It can also sample new codes to create new examples similar to its training data.
Generative Adversarial Network|GAN|A GAN trains two models together: one makes examples and the other tries to tell made-up examples from real ones. Their competition can help the maker create more realistic results.
Residual Connection||A residual connection adds an earlier layer's values directly to a later layer's result. This shortcut helps information and learning signals travel through a deep network.
Transfer Learning||Transfer learning reuses what a model learned on one task to help with another. A model that learned general picture patterns might later learn to recognize different flowers with fewer examples.
Early Stopping||Early stopping ends training when a chosen check stops improving. It is like stopping practice when more repetition starts helping memorization more than real understanding.
Cross-Entropy Loss||Cross-entropy loss measures how little probability a model gives to the correct answer. Giving a very confident wrong answer produces a much bigger penalty.
Tensor||A tensor is a container of numbers arranged along zero, one, or more directions. A single number, a list, a table, and a stack of tables are all examples.
`;

const modernAI = `
Large Language Model|LLM|A large language model learns patterns from lots of text so it can work with language and write responses. Its answers can sound convincing even when the facts are wrong.
Foundation Model||A foundation model learns from a broad collection of data and can be adapted for many jobs. It is like a common starting kit for building different AI helpers.
Generative AI|GenAI|Generative AI creates things such as stories, pictures, music, or computer code using patterns it has learned. What it makes depends on its training and the instructions it receives.
Transformer||A transformer is a kind of neural network that uses attention to connect useful parts of its input. This helps it work with relationships between words or other pieces of information.
Attention||Attention lets a model give more weight to the pieces of information that seem useful for a calculation. It is like checking the most helpful clues instead of treating every clue equally.
Self-Attention||Self-attention lets different parts of the same input share useful clues with one another. In a sentence, it can help connect a describing word with the thing it describes.
Multi-Head Attention||Multi-head attention runs several attention calculations that can look for different relationships. It is like several helpers examining the same sentence for different kinds of clues.
Positional Encoding||Positional encoding gives a model clues about where pieces of information appear in a sequence. It helps show the difference between dog bites person and person bites dog.
Token||A token is one small piece of information a language model reads or writes at a time. It can be a whole word, part of a word, punctuation, or another symbol.
Tokenization||Tokenization breaks text into the pieces a model uses and gives each piece a number. It is like cutting a sentence into labeled building blocks.
Embedding||An embedding is a list of numbers that represents a word, picture, or other item. Items with related meanings can have similar lists, like nearby locations on a meaning map.
Context Window||A context window is the limit on how many tokens a model can work with in a sequence. Think of it as the size of the desk holding the instructions, conversation, and other text it can currently use.
Prompt||A prompt is the information you give an AI to guide its reply. It might be a question, a set of instructions, an example, or a passage to explain.
Prompt Engineering||Prompt engineering means trying and improving instructions so an AI is more likely to do a task well. Clear instructions and examples can help, but they do not guarantee a correct answer.
System Prompt||A system prompt gives an AI the application's general instructions and context. It might describe the helper's role and rules, with its priority depending on how the system is built.
Zero-Shot Prompting||Zero-shot prompting asks an AI to do a task without showing it a worked example in the prompt. You might simply ask it to translate a sentence into Spanish.
Few-Shot Prompting||Few-shot prompting shows an AI a few examples before asking it to do a similar task. It is like showing two completed puzzle rows before asking someone to fill the next one.
Chain-of-Thought Prompting|CoT|Chain-of-thought prompting asks a model to work through intermediate steps before giving an answer. Written steps can still contain mistakes, so they are not proof that the answer is right.
In-Context Learning|ICL|In-context learning means a model uses examples or information in the current prompt to guide its reply. It is like consulting a note during a task without changing the model's learned settings.
Pretraining||Pretraining is an early stage where a model learns broad patterns from a large collection of examples. Later training can build on that starting knowledge for more specific jobs.
Fine-Tuning||Fine-tuning gives an already trained model more training for a particular purpose. It changes the model's learned numbers, like giving a skilled player extra practice in one game.
Instruction Tuning||Instruction tuning trains a model with examples of requests and suitable answers. It helps the model learn how to respond to instructions such as summarize this story.
Reinforcement Learning from Human Feedback|RLHF|RLHF uses people's judgments to help train an AI through reward scores. A learned scoring model often turns those preferences into feedback that guides further training.
Direct Preference Optimization|DPO|DPO trains a model using pairs of answers where one is preferred over the other. It directly encourages preferred answers without a separate round of reinforcement-learning practice.
Low-Rank Adaptation|LoRA|LoRA adapts a model by training small sets of extra numbers while keeping selected original numbers fixed. It is like adding a compact adjustment kit instead of changing the whole machine.
Quantization||Quantization stores or uses numbers with fewer possible values. It can make a model smaller and faster, like rounding measurements to save space, but may lose useful detail.
Knowledge Distillation||Knowledge distillation trains a student model using answers or other signals from a teacher model. The goal is often to make a smaller model that keeps some of the larger model's skills.
Retrieval-Augmented Generation|RAG|RAG looks up information and gives it to an AI to help it write an answer. It is like answering with an open reference book, though the lookup and the answer can still be wrong.
Vector Database||A vector database stores number lists that represent items and helps find similar lists. It can help locate passages with related meanings, even when their words differ.
Semantic Search||Semantic search looks for information by meaning rather than only matching exact words. Searching for a chilly day might also find a passage about cold weather.
Chunking||Chunking splits a large document into smaller pieces for a system to search or process. It is like dividing a textbook into sections so the useful part is easier to find.
Reranking||Reranking looks again at a list of search results and rearranges them by how useful they seem. It is like sorting a pile of possible books after a quick first search.
Grounding||Grounding connects an AI's answer to evidence, data, or things it can observe. It is like pointing to the page that supports an answer, then checking that the page really agrees.
Hallucination||An AI hallucination is an answer that sounds believable but contains made-up or unsupported information. The AI might invent a fact, a quote, or even a book that does not exist.
Temperature||Temperature is a setting that changes how predictable a model's token choices are when sampling. Lower settings usually favor more likely choices, but do not make the facts automatically correct.
Top-K Sampling||Top-k sampling lets a model choose its next token only from a fixed number of top choices. If k is five, it picks from the five highest-scoring options.
Top-P Sampling||Top-p sampling keeps a set of likely next tokens whose combined chance reaches a chosen amount. The model then picks from that set, which can be small or large depending on its scores.
Greedy Decoding||Greedy decoding always picks the next token with the highest probability. Taking the best-looking next step does not promise the best complete answer.
Beam Search||Beam search keeps several promising unfinished answers and extends them step by step. It explores more options than keeping only one, but can still miss the best answer.
Autoregressive Model||An autoregressive model predicts the next piece using the pieces that came before it. A text generator can do this repeatedly, adding one token after another.
Diffusion Model||A diffusion model learns how to remove added noise from data. To make a picture, it can start with random noise and gradually turn it into an image.
Multimodal Model||A multimodal model can work with more than one kind of information, such as text, images, or sound. Depending on its design, it might explain a photo or create a picture from words.
Mixture of Experts|MoE|A mixture-of-experts model has several specialized parts and selects some of them for each input. It is like sending a question to a few relevant helpers instead of asking the whole team.
AI Agent||An AI agent uses a model to choose actions while working toward a goal over several steps. It might look up information, use a tool, check the result, and decide what to do next.
Tool Calling||Tool calling lets an AI ask an application to run a specific operation. It is like asking a calculator to do a sum and using the returned answer.
Prompt Injection||Prompt injection hides unwanted instructions inside material an AI reads, such as a webpage. It is like a note inside a book trying to tell the reader to ignore the teacher's directions.
Jailbreak||A jailbreak is an attempt to make an AI bypass its intended behavior rules. A trick that works in one situation may not work in another.
Guardrails||Guardrails are checks and limits meant to reduce unwanted AI behavior. Like safety rails on a path, they help but cannot prevent every possible problem.
Model Evaluation||Model evaluation checks how well an AI works on chosen tasks. Useful checks include the jobs people will actually use it for, along with mistakes a single score might hide.
Inference||Inference means using a trained model to produce a result from an input. When you send a picture to a trained cat detector and get its answer, that is inference.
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
