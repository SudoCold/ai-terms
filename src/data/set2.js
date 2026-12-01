// Additional concepts for Set 2; no term is reused from Set 1.
export const set2Subjects = [
`Probability||Probability is a number that describes how likely something is to happen. Zero means impossible and one means certain, with values in between for other chances.
Conditional Probability||Conditional probability is the chance of something happening when you already know another fact. The chance that the ground is wet changes if you know it has just rained.
Bayes' Theorem||Bayes' theorem is a math rule for updating a belief when new clues arrive. It combines what you thought before with how well the new clue fits each possible explanation.
Prior Probability||A prior probability is the chance you assign to an idea before looking at the current clue. You might start with the usual chance of rain before checking today's clouds.
Posterior Probability||A posterior probability is an updated chance after using new evidence. It is like revising your rain prediction after seeing dark clouds, using both the clue and your earlier estimate.
Likelihood||Likelihood asks how well a possible explanation fits the evidence you already saw. If you find wet footprints, you can compare how expected they would be after rain or after a swim.
Random Variable||A random variable is a number tied to an outcome you do not yet know. The number showing after you roll a die is one example.
Expected Value||Expected value is the average outcome you would expect over many repeats, with more likely outcomes counting more. For a fair six-sided die it is three and a half, even though no roll shows that number.
Variance||Variance measures how spread out values are by averaging their squared distances from the mean. A class with very different test scores has more variance than one where almost everyone scores alike.
Entropy||Entropy measures how much uncertainty there is about an outcome. A fair coin is harder to predict than a coin that almost always lands heads, so it has higher entropy.
Information Gain||Information gain measures how much a clue reduces uncertainty. In a guessing game, a question that rules out many possible answers can give more information.
Bayesian Network||A Bayesian network is a diagram that connects uncertain events and describes how their chances depend on one another. It could connect rain, a sprinkler, and wet grass to help reason about what happened.
Markov Property||The Markov property means the current state gives all the information needed to predict the next state in a model. Once you know that state, the earlier history adds no extra clue.
Markov Decision Process|MDP|A Markov decision process describes a world using states, actions, chances of change, and rewards. It is like a game rule book for teaching an agent to make choices over time.
Policy||A policy is the rule an agent uses to choose what action to take. A game-playing agent might follow a policy that chooses a move based on the current board.
Reward Function||A reward function gives an agent points for what happens after its actions. The points need care, because an agent might find a way to score well without doing what people intended.
Value Function||A value function estimates how much reward an agent can expect later from a situation or choice. It is like judging a game position by future opportunities, not only the points earned now.
Discount Factor||A discount factor controls how much future rewards count compared with rewards now. A smaller factor makes distant rewards matter less in the agent's calculations.
Exploration||Exploration means trying actions to learn what happens. A game-playing agent might try an unfamiliar move even when a familiar move seems better right now.
Exploitation||Exploitation means choosing what seems best based on what an agent already knows. It is like choosing your favorite snack instead of trying a new one.
Partially Observable Environment||A partially observable environment is a world where an agent cannot see all the information about the current situation. It is like playing a card game without seeing the other players' cards.
Utility Function||A utility function gives outcomes scores to show which ones are preferred. A trip planner might give higher scores to journeys that are quick, cheap, and comfortable.
Objective Function||An objective function is the score a system tries to make as high or as low as possible. For a delivery plan, the goal might be to make total travel time as small as possible.
Optimization||Optimization means searching for a better choice using a goal and any rules that must be followed. It is like trying to find a shorter route that still visits every required stop.
Local Optimum||A local optimum is a choice that is better than the nearby choices a search considers. It is like standing on a small hilltop even though a taller hill lies farther away.
Global Optimum||A global optimum is a best possible choice among all allowed choices. It is like finding a tallest hill in the whole map rather than just a nearby hilltop.
Combinatorial Explosion||Combinatorial explosion happens when the number of possibilities grows very quickly as you add more choices. Even a few extra stops can make the number of possible delivery routes enormous.
Greedy Algorithm||A greedy algorithm takes the best-looking immediate choice at each step. Like grabbing the biggest piece first, this can work well but may miss a better overall plan.
Uniform-Cost Search||Uniform-cost search always checks the unfinished route with the lowest cost so far. With suitable rules and costs that are not negative, it can find a cheapest route to the goal.
Admissible Heuristic||An admissible heuristic is a guess of the remaining cost that is never too high. A straight-line distance is such a guess for a road trip when roads cannot be shorter than that line.
Propositional Logic||Propositional logic works with statements that are true or false and joins them with words like and, or, and not. It can express a rule such as if it rains, the ground gets wet.
First-Order Logic|FOL|First-order logic describes things, their properties, and how they relate, using rules about some or all of them. It can say that every student has a teacher.
Predicate||A predicate is a description or relationship that becomes true or false once you name the things involved. Taller than becomes a claim when you specify two people to compare.
Logical Entailment||Logical entailment means a conclusion must be true whenever the starting statements are true. If all cats are animals and Pip is a cat, those statements entail that Pip is an animal.
Unification||Unification fills in missing names or values so two symbolic expressions match. It can match a rule about any animal with a fact about one particular dog.
Resolution||Resolution combines logical statements that contain opposite claims to find what else follows. From either rain or a sprinkler made the grass wet and it did not rain, it can conclude the sprinkler did it.
Semantic Network||A semantic network is a web of concepts joined by labeled relationships. It might connect canary to bird with a link meaning is a kind of.
Case-Based Reasoning||Case-based reasoning solves a new problem by finding a similar old problem and adapting its solution. It is like remembering how you fixed a similar bicycle problem last time.
Causal Inference||Causal inference tries to find out whether changing one thing actually changes another. It asks whether watering helps plants grow, rather than only noticing that watered plants are often taller.
Counterfactual Reasoning||Counterfactual reasoning asks what might have happened if something had been different. You might ask whether a plant would have survived if it had received more water.
Correlation||Correlation means two measurements tend to vary together in some pattern. Ice cream sales and hot weather can rise together, but that does not mean ice cream causes the heat.
Uncertainty||Uncertainty means there is something you do not know for sure. A weather model can estimate the chance of rain while still being unable to promise what will happen.
Robustness||Robustness means a system keeps working well when certain things change or get disturbed. A picture recognizer might be robust to dimmer lighting but still struggle with heavy blur.
Adversarial Example||An adversarial example is an input deliberately changed to make a model give an unwanted answer. A tiny alteration to a picture might confuse a model even when a person barely notices it.
Distribution Shift||Distribution shift happens when the examples a model meets differ from the ones used to build it. A model trained on sunny street photos may struggle with snowy night photos.
Data Provenance||Data provenance records where information came from and what happened to it along the way. It is like a travel diary for data that helps people trace mistakes.
Dataset||A dataset is an organized collection of examples or measurements. A folder of animal pictures with their names could be a dataset for teaching a model.
Annotation||Annotation adds notes or labels to information. Drawing a box around each dog in a photo is one way to annotate pictures for AI training.
Ground Truth||Ground truth is the reference answer treated as correct when teaching or checking a model. People should still check it, because labels and measurements can contain mistakes.
Benchmark||A benchmark is a shared set of tasks used to compare systems. It is like giving everyone the same quiz, though doing well on it does not prove skill at every real job.
`,
`Bootstrapping||Bootstrapping makes many new sample groups by repeatedly drawing from the data you already have, allowing repeats. Comparing the groups helps estimate how much a result might vary.
Bagging||Bagging trains several models on different samples drawn from the same collection, allowing repeated examples. It then combines their answers, like asking several practice groups to vote.
Stacking||Stacking trains one model to combine the predictions of several other models. The combining model should practice on predictions for examples those helpers did not train on, so it does not get unfair hints.
Ensemble Learning||Ensemble learning combines several models to make a prediction together. It is like asking a team whose different strengths can help balance out individual mistakes.
Voting Classifier||A voting classifier combines category guesses from several models to choose an answer. It can count votes or combine estimated chances, sometimes giving stronger helpers more say.
AdaBoost||AdaBoost builds a team of models while paying more attention to examples earlier helpers got wrong. Wrong labels and very unusual examples can make this extra attention unhelpful.
Extra Trees||Extra Trees combines many decision trees that use extra randomness when choosing where to split examples. It is like getting answers from question trees that explored different possible rules.
Gaussian Process|GP|A Gaussian process is a math model that considers many possible curves or functions that could fit observations. It can predict a value and estimate how uncertain it is under the model's assumptions.
Gaussian Mixture Model|GMM|A Gaussian mixture model describes data as a blend of bell-shaped groups. A point can partly belong to several groups, like being between two overlapping clouds of dots.
DBSCAN||DBSCAN groups points that are packed closely together and marks lonely points as possible noise. It is like finding crowds on a map without choosing the number of crowds first.
Hierarchical Clustering||Hierarchical clustering builds groups inside bigger groups by joining or dividing them step by step. Its tree diagram is like a family tree of clusters, showing broad and detailed groupings.
Density Estimation||Density estimation works out which regions of possible values have many examples and which have few. Think of a map showing crowded and quiet areas in the data.
Anomaly Detection||Anomaly detection looks for examples that differ from the usual pattern. A strange reading could be a broken sensor, a rare event, or something worth investigating.
Isolation Forest||Isolation Forest finds unusual examples by randomly splitting data into smaller groups. An example that is easy to separate from the rest is treated as more unusual.
One-Class Classification||One-class classification learns what one familiar group looks like and flags things that do not fit. It is like learning normal machine sounds so an unfamiliar noise stands out.
Association Rule Learning||Association rule learning finds things that often appear together in data. A shop might notice that bread and milk are often bought together, without proving one purchase causes the other.
Collaborative Filtering||Collaborative filtering recommends things using patterns in what people liked or used. If people with tastes like yours enjoyed a book, it might suggest that book to you.
Content-Based Filtering||Content-based filtering recommends things by comparing their features with what you already like. If you enjoy space stories, it might suggest another book about astronauts.
Matrix Factorization||Matrix factorization breaks a large table of numbers into smaller tables that can approximately rebuild it. A recommendation app can use hidden patterns in those tables to guess missing ratings.
Online Learning||Online learning updates a model as new examples arrive. It is like adjusting a running guess after each new clue instead of starting all the practice over again.
Active Learning||Active learning lets a model help choose which examples a person should label next. It is like a student asking about the questions whose answers would teach it the most.
Federated Learning||Federated learning lets several devices or groups help train a shared model while keeping their raw data locally. They share updates instead, though updates can still reveal private details without added protection.
Multi-Task Learning||Multi-task learning trains a model on related jobs together using some shared parts. Learning to recognize both animals and their body parts might help each task through shared clues.
Metric Learning||Metric learning teaches a model a useful way to measure how alike things are. It aims to place related items closer together on a number-based map.
Ranking||Ranking puts items in an order based on how useful or preferred they seem. A search engine ranks pages so the most helpful matches appear near the top.
Pairwise Ranking||Pairwise ranking learns which of two items should come first. Many small comparisons can help a model learn how to order a longer list.
Calibration||Calibration checks whether a model's stated chances match how often things really happen. Among many predictions of a seventy percent chance of rain, rain should happen about seventy percent of the time.
Brier Score||The Brier score checks probability predictions by averaging squared differences from the actual outcomes, written as zero or one. Smaller scores mean better predictions, with confident wrong guesses receiving larger penalties.
Log Loss||Log loss gives a penalty when a model assigns a low chance to the answer that actually happens. Being very sure of a wrong answer earns a particularly large penalty.
Mean Absolute Error|MAE|Mean absolute error averages how far number predictions are from the correct values, ignoring the direction of each mistake. Being three degrees too warm counts the same as three degrees too cold.
Root Mean Squared Error|RMSE|Root mean squared error squares prediction mistakes, averages them, and takes a square root. It uses the same units as the answer while making big mistakes count more strongly.
Coefficient of Determination|R2|The coefficient of determination compares a model's squared mistakes with always guessing the average answer. A score of one means a perfect fit, while a negative score means it did worse than that simple guess.
Specificity||Specificity asks how many actual negative cases a model correctly leaves unflagged. If ten messages are not spam and nine stay unflagged, specificity is nine out of ten.
False Positive Rate|FPR|The false positive rate asks how many actual negative cases are wrongly flagged as positive. If ten messages are not spam and two are flagged as spam, the rate is two out of ten.
Precision-Recall Curve||A precision-recall curve shows how catching more positive cases affects the trustworthiness of positive predictions as the cutoff changes. It helps compare missing real cases with raising false alarms.
Decision Threshold||A decision threshold is the cutoff that turns a score into a yes-or-no choice. Lowering a spam cutoff may catch more spam but can also flag more good messages.
Stratified Sampling||Stratified sampling splits a population into groups and takes samples from each group. It can help a small sample include the same balance of categories as the larger collection.
Time-Series Split||A time-series split uses earlier examples for training and later examples for checking. It is like practicing with last month's weather before predicting next month's, without peeking into the future.
Group Split||A group split keeps examples from the same group together when dividing training and checking data. Keeping all photos of one person on the same side avoids an unfairly familiar test.
Missing-Value Imputation||Missing-value imputation fills empty entries with chosen or estimated values. The filling rule should be learned from training examples so the final test does not give away clues.
One-Hot Encoding||One-hot encoding represents a category with a list containing one active spot and zeros everywhere else. Red, blue, and green could each switch on a different spot without implying any color comes first.
Ordinal Encoding||Ordinal encoding replaces category names with numbers that have an order. Small, medium, and large could become one, two, and three when that ordering makes sense for the task.
Target Encoding||Target encoding replaces a category with a summary of the answers seen for that category in training. It needs careful checks to stop an example's own answer from becoming an unfair clue.
Feature Selection||Feature selection chooses which input clues a model will use. Dropping unhelpful or repeated clues can make the model simpler, though it does not always improve predictions.
Permutation Importance||Permutation importance shuffles one input clue's values and checks how much worse a model performs. A big drop suggests the model relied on that clue, though related clues can complicate the result.
Partial Dependence||Partial dependence plots how a model's average prediction changes as you vary one or a few inputs. The plot can mislead when it combines input values that rarely go together in real life.
Grid Search||Grid search tries every combination in a chosen list of model settings. It is like testing every listed oven temperature with every listed baking time to compare results.
Random Search||Random search tries randomly chosen combinations of model settings. It can explore many possibilities without checking every point on a fixed grid.
Bayesian Optimization||Bayesian optimization uses results from earlier trials to choose promising settings to test next. It balances trying likely winners with exploring choices it knows less about.
Learning Curve||A learning curve shows how a model's performance changes with more examples or more training. It helps reveal whether extra practice is still helping or whether the model has other problems.
`,
`Multilayer Perceptron|MLP|A multilayer perceptron is a neural network with several layers of units that pass information forward. Its connected layers and bending calculation rules help it learn more than simple straight-line patterns.
Feedforward Network||A feedforward network passes information from the input toward the output without looping back to an earlier step. Think of a one-way assembly line where each station changes the information.
Dense Layer||A dense layer connects every incoming value to every output unit in that layer. Each connection has a learned weight, so every unit can use clues from the whole input list.
Model Capacity||Model capacity describes how complicated a pattern a model is able to represent. A bigger pattern-learning toolbox can help, but it can also make memorizing practice examples easier.
Receptive Field||A receptive field is the part of an input that can affect a particular unit in a network. As more layers combine clues, one unit can use information from a larger part of the picture.
Feature Map||A feature map is a grid of values showing where a learned pattern appears in an input. One map might respond to vertical edges while another responds to different shapes.
Channel||A channel is one set of values within a picture or a network's internal data. A color picture has red, green, and blue channels, while a network can learn channels for other patterns.
Dilated Convolution||Dilated convolution checks a pattern using filter positions spaced apart with gaps. It is like looking through spread-out holes so the same number of checks covers a wider area.
Depthwise Separable Convolution||Depthwise separable convolution first filters each channel separately and then mixes information between channels. Splitting the work this way can use fewer calculations than doing both jobs together.
Transposed Convolution||Transposed convolution is a learnable operation often used to turn a small grid into a larger one. It does not simply undo a previous convolution, even though it can help build bigger images.
Global Average Pooling||Global average pooling takes the average value across every position in each feature map. It turns each map into one number that summarizes that pattern across the whole input.
Object Detection||Object detection finds objects in a picture and estimates where they are. It might label three dogs and draw a separate box around each one.
Image Segmentation||Image segmentation labels individual pixels or regions in a picture. Instead of just drawing a box around a dog, it can mark the exact pixels belonging to the dog.
Bounding Box||A bounding box is a rectangle marking where an object or region is in a picture. A detector might draw one around a car along with its best guess of the object's type.
Intersection over Union|IoU|Intersection over union compares two regions by dividing their shared area by the total area covered by either region. Identical boxes score one, while boxes with no overlap score zero.
Non-Maximum Suppression|NMS|Non-maximum suppression removes extra overlapping detections that may refer to the same object. It keeps stronger-scoring choices according to an overlap rule, so one dog is less likely to get many boxes.
Data Augmentation||Data augmentation makes varied training examples by changing existing ones in suitable ways. Flipping a cat photo might help a model recognize cats facing either direction.
Mixup||Mixup blends two training examples and blends their answer labels in the same proportions. It is like practicing with a partly cat and partly dog image instead of only clear examples.
Label Smoothing||Label smoothing makes training targets a little less absolute than saying one category is completely certain. It can discourage a model from becoming too confident in its guesses.
Class Weighting||Class weighting makes mistakes on some categories count more during training. It can help a model pay attention to rare cases instead of focusing almost entirely on common ones.
Focal Loss||Focal loss makes easy examples count less in the training mistake score. That gives harder examples more attention, like spending less practice time on questions already answered well.
Dice Loss||Dice loss measures a mistake using how much predicted and correct regions overlap. It can help train a model to color the right pixels when outlining something in a picture.
Contrastive Learning||Contrastive learning teaches a model by comparing related and unrelated examples. It can learn to place two views of the same object closer together than views of different objects.
Triplet Loss||Triplet loss compares a starting example with one related example and one unrelated example. It pushes the model to make the related one closer by a chosen amount.
Siamese Network||A Siamese network uses the same learned settings to process two or more inputs and compare them. It is useful for checking whether pictures show similar things or matching items.
Latent Space||A latent space is a model's hidden number-based map of information. Locations in that map can represent patterns that help the model compare examples or create new ones.
Bottleneck Layer||A bottleneck layer limits how much information can pass through the middle of a network. It is like packing a big bag into a small box, encouraging a more compact description.
Skip Connection||A skip connection carries information past one or more network layers. It is like a shortcut that lets later layers use earlier clues directly.
U-Net||U-Net is a network that first shrinks an input into compact patterns and then builds a detailed output. Connections between matching stages help bring back fine details, such as object outlines in a picture.
Vision Transformer|ViT|A vision transformer splits a picture into small patches and processes them with transformer layers. Attention lets the patches share clues about how different parts of the image relate.
Patch Embedding||A patch embedding turns a small piece of a picture into a list of numbers. A vision transformer uses these lists as the pieces it reads and compares.
Graph Neural Network|GNN|A graph neural network learns from things connected by relationships, called nodes and edges. It can study a friendship network or atoms connected in a molecule.
Message Passing||Message passing lets connected nodes in a graph share and combine information. After several rounds, a node can use clues from neighbors that are more than one link away.
Graph Convolution||Graph convolution mixes a node's own information with information from nearby connected nodes. It is like updating your notes by adding clues from your neighbors in a network.
Temporal Convolutional Network|TCN|A temporal convolutional network slides pattern finders across a sequence over time. It can look for patterns in sounds or sensor readings without carrying a recurrent memory from step to step.
Teacher Forcing||Teacher forcing gives a sequence model the correct previous answer during training before it predicts the next piece. Later it may need to use its own earlier guesses, which can make the job harder.
Truncated Backpropagation Through Time|TBPTT|Truncated backpropagation through time limits how far backward learning signals travel through a recurrent sequence. It saves memory and work, but makes learning connections across very distant steps harder.
Gradient Accumulation||Gradient accumulation collects learning signals from several small batches before adjusting the model. It is like gathering feedback from several groups before making one combined change.
Mixed-Precision Training||Mixed-precision training uses some number formats with less detail and others with more detail. This can save memory and time while keeping important calculations accurate enough.
Loss Scaling||Loss scaling temporarily makes a mistake score larger before calculating learning signals, then scales the signals back. It helps tiny values avoid being rounded away in some low-precision calculations.
Gradient Checkpointing||Gradient checkpointing saves only some middle results during training and recalculates others when needed. It is like keeping a few bookmarks instead of copying every page, saving memory at the cost of extra work.
Learning Rate Schedule||A learning rate schedule changes the size of a model's adjustment steps during training. It might start with larger steps and later use smaller ones for finer adjustments.
Learning Rate Warmup||Learning rate warmup starts training with small adjustment steps and gradually makes them larger. It is like easing into a run instead of immediately sprinting.
Cosine Annealing||Cosine annealing changes the learning rate along a smooth, curved schedule based on a cosine wave. It often lowers the step size from a larger starting value toward a smaller one.
Weight Decay||Weight decay nudges a model's adjustable weights toward zero during training. It can discourage overly large weights, though exactly how it works depends on the learning method.
AdamW||AdamW is a learning method that combines Adam's adaptive steps with a separate weight-shrinking step. Keeping those jobs separate gives more direct control over how weights shrink.
Momentum||Momentum uses a running memory of earlier learning signals when choosing a model's next adjustment. It is like a rolling ball that builds speed in a steady direction and smooths out small wobbles.
Frozen Layer||A frozen layer keeps its learned numbers unchanged while other parts of a model continue training. It is like keeping a useful foundation in place while adjusting the parts above it.
Model Pruning||Model pruning removes chosen weights, units, or connections from a model. It is like trimming a large machine to make it smaller while trying to keep it working well.
Model Checkpoint||A model checkpoint is a saved copy of a model's learned numbers at a particular training step. It can let training resume later or help people choose which saved version works best.
`,
`Causal Language Modeling||Causal language modeling trains a model to predict a token using only the earlier allowed tokens. It is like guessing the next word in a story without peeking at the words ahead.
Masked Language Modeling||Masked language modeling trains a model to guess hidden pieces using the surrounding text. It is like filling blanks in a sentence with clues on both sides.
Encoder-Decoder Model||An encoder-decoder model first turns an input into useful internal information, then uses it to make an output. It can read a sentence in one language and produce a translation in another.
Cross-Attention||Cross-attention lets one set of model values look for helpful clues in another set. A translation decoder can use it to check the original sentence while writing the translated one.
Causal Mask||A causal mask blocks a model from seeing later positions when making a prediction. It is like covering the rest of a sentence while practicing what word comes next.
Rotary Positional Embedding|RoPE|Rotary positional embeddings turn certain number lists by angles tied to their token positions. This helps attention compare how far apart pieces of a sequence are.
Grouped-Query Attention|GQA|Grouped-query attention lets several attention heads share some of the information they look up. It is like small teams sharing reference notes, which saves memory compared with separate notes for every head.
Multi-Query Attention|MQA|Multi-query attention lets all query heads share one set of key and value information. It is like many readers using the same reference notes, reducing how much information must be stored and moved.
Key-Value Cache|KV Cache|A key-value cache saves certain attention calculations for tokens the model has already processed. Reusing these notes saves work when the model generates the next token.
Prefill||Prefill is the stage where a language model processes your prompt before generating new tokens. It builds useful internal information and saved attention values, so a longer prompt can mean more waiting.
Decode Phase||The decode phase is when a language model generates new tokens after processing the prompt. In many models, each new token uses the prompt and the tokens already produced.
Time to First Token|TTFT|Time to first token measures the wait from sending a request until the first output token arrives. That wait can include standing in a queue and processing the prompt.
Token Throughput||Token throughput counts how many tokens a system can process or generate in a given time. It is like measuring how many small text blocks pass through a machine each second.
Continuous Batching||Continuous batching keeps a group of AI requests moving by adding new ones as others finish. It is like filling empty seats on a ride so the machine stays busy.
Paged Attention||Paged attention stores saved attention information in separate memory blocks instead of requiring one long stretch. It is like keeping notes on numbered pages that can fit into available spaces.
Speculative Decoding||Speculative decoding has a cheaper helper suggest several next tokens for a main model to check. With the right checking rules, it can generate faster while keeping the main model's output probabilities.
Prefix Caching||Prefix caching reuses calculations for the identical beginning of compatible prompts. It is like saving work on instructions that appear at the start of many requests.
Sliding-Window Attention||Sliding-window attention lets each token directly check only a nearby range of other tokens. It saves work, but distant clues are harder to reach directly.
Long-Context Model||A long-context model can work with a relatively large amount of text or other tokenized information at once. A bigger workspace does not guarantee it will use every detail correctly.
Context Compression||Context compression shortens information before giving it to a model. Like writing summary notes, it can save space while accidentally leaving out something important.
Prompt Template||A prompt template is a reusable set of instructions with spaces for changing details. It is like a form where you fill in the topic and the text you want summarized.
Chat Template||A chat template arranges messages and speaker labels in the exact form a chat model expects. It is like formatting a play script so the model can tell who said what.
Special Token||A special token is a token assigned a particular job instead of being ordinary text. It might mark the start of a message, identify a speaker, or signal the end.
Byte-Pair Encoding|BPE|Byte-pair encoding builds reusable text pieces by repeatedly joining neighboring pieces that appear together often. Tokenizers can use this idea to split words into common smaller blocks.
SentencePiece||SentencePiece is a toolkit that learns how to split raw text into reusable token pieces. It can work without relying on spaces to show where every word begins and ends.
Perplexity||Perplexity measures how surprised a model is by the tokens in a test passage. Lower scores mean better prediction on that test, but fair comparisons need compatible tokenizers and test conditions.
Beam Width||Beam width is the number of unfinished candidate answers kept at each step of beam search. Keeping more options takes extra work and does not always produce a better final reply.
Repetition Penalty||A repetition penalty changes token scores to discourage a model from repeating itself. Too strong a penalty can also stop useful repetition and make the writing awkward.
Stop Sequence||A stop sequence is a chosen piece of text that tells a generation system when to end its output. The system's rules decide whether that ending text appears in the final reply.
Structured Output||Structured output asks or requires a model to put its answer in a particular format. A perfectly shaped form can still contain wrong facts, so its contents need checking too.
Constrained Decoding||Constrained decoding limits which next tokens a model is allowed to choose using rules. It can keep an answer in the right format without ensuring the information inside is true.
JSON Schema||JSON Schema describes what is allowed in a piece of structured JSON data. It is like a form's rule book saying which fields are required and which must contain numbers or text.
Dense Retrieval||Dense retrieval turns a search question and documents into number lists and looks for close matches. It can find related meanings even when the exact words are different.
Sparse Retrieval||Sparse retrieval matches searches and documents using number lists where most entries are zero. Often, only the entries for words present in a document carry values.
Hybrid Search||Hybrid search combines more than one way of finding information. It might mix exact word matches with meaning-based matches to build a more useful result list.
BM25||BM25 ranks search results using matching words, how rare those words are, and document length. It helps judge whether a page is a good word-based match for a query.
Cosine Similarity||Cosine similarity compares the directions of two number lists rather than their overall sizes. Lists pointing in similar directions get higher similarity scores, which can help compare text embeddings.
Approximate Nearest Neighbor Search|ANN Search|Approximate nearest neighbor search quickly looks for nearby number lists without promising to find every closest match. It trades a little exactness for faster searches through large collections.
Cross-Encoder||A cross-encoder reads two inputs together to score how well they relate. It can closely compare a question and a passage, but checking many pairs can take extra work.
Bi-Encoder||A bi-encoder turns two inputs into number lists separately and then compares those lists. Document lists can be prepared ahead of time, making searches faster.
Query Expansion||Query expansion adds related words or ideas to a search request. Adding automobile to a search for car might find more useful results, but extra wording can also bring irrelevant ones.
Metadata Filtering||Metadata filtering narrows search results using details such as date, source, or file type. It is like asking a library for only books from a particular year.
Retrieval Recall||Retrieval recall measures how many relevant items a search finds out of all the relevant items available. If ten passages are relevant and the search returns six of them, recall is six out of ten.
Citation Attribution||Citation attribution links a statement to the source meant to support it. Like checking a book page in a school report, you still need to see whether the source actually backs the claim.
Faithfulness||Faithfulness asks whether an answer or explanation accurately reflects the information it is based on. A faithful summary sticks to what its source says instead of adding unsupported details.
Reward Model||A reward model learns to give scores for how well an answer or action matches preferences. Like an imperfect judge, its scores can miss things people actually care about.
Preference Dataset||A preference dataset collects judgments about which answers or actions people prefer. It might contain two replies to each question and a mark showing which reply was better.
Synthetic Data||Synthetic data is made artificially instead of recorded directly from the real-world activity being studied. It can provide extra practice examples, but can also repeat mistakes or miss important real-life details.
Model Card||A model card describes what a model is for, how it was tested, and what its limits are. It is like an information label that helps people decide whether the model fits their task.
Red Teaming||Red teaming means deliberately testing a system to uncover mistakes, weaknesses, or harmful behavior. It is like asking careful testers to find where things can go wrong, without proving every problem has been found.
`,
];
