const questions = [
  {
    category: "Vocabulary",
    prompt: "The meeting was ____ until Friday because the manager was ill.",
    options: ["put off", "put up", "put out", "put on"],
    answer: 0,
    explanation: "“Put off” means to postpone something until a later time.",
  },
  {
    category: "Street English",
    prompt: "Your friend says, “I can give you a lift to the station.” What are they offering?",
    options: ["To carry your bags", "To drive you somewhere", "To help you find a taxi", "To wait at the station"],
    answer: 1,
    explanation: "In informal English, “give someone a lift” means to take them somewhere in a vehicle.",
  },
  {
    category: "Grammar in context",
    prompt: "I ____ this book for a week, and I still haven't finished it.",
    options: ["read", "am reading", "have been reading", "had read"],
    answer: 2,
    explanation: "Use the present perfect continuous for an activity that started in the past and is still continuing.",
  },
  {
    category: "Vocabulary",
    prompt: "Nina is very ____; you can always rely on her to do what she promises.",
    options: ["sensible", "reliable", "suitable", "available"],
    answer: 1,
    explanation: "A reliable person can be trusted to do what they say they will do.",
  },
  {
    category: "Street English",
    prompt: "“I'm afraid I can't make it tonight.” What does this mean?",
    options: ["I can't understand it", "I can't decide tonight", "I can't attend tonight", "I can't prepare tonight"],
    answer: 2,
    explanation: "“I can't make it” is a common way to say you cannot come to an event or appointment.",
  },
  {
    category: "Grammar in context",
    prompt: "If I ____ about the roadworks, I would have left earlier.",
    options: ["knew", "had known", "would know", "have known"],
    answer: 1,
    explanation: "This is a third conditional: if + past perfect, followed by would have + past participle.",
  },
  {
    category: "Vocabulary",
    prompt: "The new café is popular, so it gets very ____ around lunchtime.",
    options: ["crowded", "narrow", "ordinary", "polite"],
    answer: 0,
    explanation: "A crowded place is full of people, often with little space to move.",
  },
  {
    category: "Street English",
    prompt: "A colleague says, “Could you keep an eye on my bag?” What do they want?",
    options: ["Move it out of the way", "Watch it for a short time", "Help them carry it", "Check what's inside"],
    answer: 1,
    explanation: "“Keep an eye on” something means to watch it and make sure it is safe.",
  },
  {
    category: "Grammar in context",
    prompt: "The woman ____ lives next door is a professional musician.",
    options: ["which", "whose", "who", "where"],
    answer: 2,
    explanation: "Use “who” to introduce a relative clause that gives information about a person.",
  },
  {
    category: "Vocabulary",
    prompt: "We need to ____ a decision before the end of the day.",
    options: ["do", "make", "take", "set"],
    answer: 1,
    explanation: "The natural collocation is “make a decision.”",
  },
  {
    category: "Street English",
    prompt: "“That sounds like a good idea. I'm all for it.” What does the speaker mean?",
    options: ["They strongly support it", "They want to hear more", "They think it's too expensive", "They have already tried it"],
    answer: 0,
    explanation: "“I'm all for it” means you fully support or agree with a suggestion.",
  },
  {
    category: "Grammar in context",
    prompt: "You ____ wear a suit to the interview; it's a formal company.",
    options: ["had better", "would rather", "are used to", "would prefer"],
    answer: 0,
    explanation: "“Had better” gives strong advice, often when there may be a consequence.",
  },
  {
    category: "Vocabulary",
    prompt: "The instructions were so ____ that nobody knew what to do next.",
    options: ["clear", "confusing", "patient", "accurate"],
    answer: 1,
    explanation: "Something confusing is difficult to understand or follow.",
  },
  {
    category: "Street English",
    prompt: "“Would you mind opening the window?” What is the best response?",
    options: ["Yes, I would mind.", "Not at all.", "I don't think so.", "Never mind."],
    answer: 1,
    explanation: "“Not at all” politely means you are happy to do it. “Never mind” means it is not important.",
  },
  {
    category: "Grammar in context",
    prompt: "By the time we arrived, the film ____.",
    options: ["already started", "has already started", "had already started", "was already starting"],
    answer: 2,
    explanation: "Use the past perfect for an event completed before another past event.",
  },
  {
    category: "Vocabulary",
    prompt: "The company is looking for a ____ solution that won't cost too much.",
    options: ["affordable", "valuable", "convenient", "profitable"],
    answer: 0,
    explanation: "An affordable product or service is reasonably priced and within someone's budget.",
  },
  {
    category: "Street English",
    prompt: "“I didn't catch your name.” What is the speaker asking?",
    options: ["Could you say your name again?", "Did you catch the bus?", "What does your name mean?", "Can I write your name down?"],
    answer: 0,
    explanation: "“I didn't catch that” means you didn't hear or understand something that was said.",
  },
  {
    category: "Grammar in context",
    prompt: "This is the first time I ____ sushi.",
    options: ["try", "tried", "have tried", "am trying"],
    answer: 2,
    explanation: "Use the present perfect after “This is the first time” to describe an experience up to now.",
  },
  {
    category: "Vocabulary",
    prompt: "The instructions say the medicine may ____ your ability to drive.",
    options: ["affect", "effect", "offer", "result"],
    answer: 0,
    explanation: "“Affect” is usually a verb meaning to influence. “Effect” is most often a noun.",
  },
  {
    category: "Street English",
    prompt: "“I'll get back to you by Monday.” What will the speaker do?",
    options: ["Return something on Monday", "Contact you again before or on Monday", "Visit you on Monday", "Ask someone else for help"],
    answer: 1,
    explanation: "“Get back to someone” means to contact them again with a reply or update.",
  },
  {
    category: "Grammar in context",
    prompt: "The train was delayed ____ heavy snow.",
    options: ["because", "because of", "although", "despite of"],
    answer: 1,
    explanation: "“Because of” is followed by a noun phrase. Here, “heavy snow” is a noun phrase.",
  },
  {
    category: "Vocabulary",
    prompt: "It took a while, but we finally ____ a solution to the problem.",
    options: ["came up with", "looked up to", "got away with", "ran out of"],
    answer: 0,
    explanation: "“Come up with” means to think of or produce an idea or solution.",
  },
  {
    category: "Street English",
    prompt: "Your host says, “Make yourself at home.” What should you do?",
    options: ["Help clean the house", "Feel comfortable and relax", "Find a place to stay", "Wait until they return"],
    answer: 1,
    explanation: "This friendly expression invites a guest to relax and feel comfortable.",
  },
  {
    category: "Grammar in context",
    prompt: "I wish I ____ more time to practise before the exam.",
    options: ["have", "will have", "had", "would have"],
    answer: 2,
    explanation: "Use “I wish” + past simple to talk about a present situation you would like to change.",
  },
  {
    category: "Vocabulary",
    prompt: "The hotel is within walking ____ of the old town.",
    options: ["space", "distance", "length", "range"],
    answer: 1,
    explanation: "The fixed expression “within walking distance” means close enough to walk to.",
  },
  {
    category: "Street English",
    prompt: "“It's up to you where we eat.” What does this mean?",
    options: ["You can choose", "You need to pay", "You should hurry", "You have already decided"],
    answer: 0,
    explanation: "“It's up to you” means the decision is yours to make.",
  },
  {
    category: "Grammar in context",
    prompt: "She asked me where ____ the tickets.",
    options: ["did I buy", "I had bought", "have I bought", "had I buy"],
    answer: 1,
    explanation: "In reported questions, use statement word order. The past perfect shows the purchase happened earlier.",
  },
  {
    category: "Vocabulary",
    prompt: "I was ____ to hear that you got the job. Well done!",
    options: ["delighted", "annoyed", "ashamed", "confused"],
    answer: 0,
    explanation: "“Delighted” means very pleased or happy about something.",
  },
  {
    category: "Street English",
    prompt: "“Sorry to bother you, but could I ask a quick question?” This is a ____ way to start.",
    options: ["rude", "polite", "uncertain", "impatient"],
    answer: 1,
    explanation: "“Sorry to bother you” is a polite way to get someone's attention before asking for help.",
  },
  {
    category: "Grammar in context",
    prompt: "You won't improve ____ you practise regularly.",
    options: ["unless", "if", "despite", "whether"],
    answer: 0,
    explanation: "“Unless” means “if not”: you won't improve if you don't practise regularly.",
  },
  {
    category: "Street English",
    prompt: "Your friend says, “I'm knackered.” How do they feel?",
    options: ["Very tired", "A little nervous", "Really hungry", "Quite annoyed"],
    answer: 0,
    explanation: "“Knackered” is informal British English for very tired. In American English, people often say “wiped out.”",
  },
  {
    category: "Street English",
    prompt: "“Fancy grabbing a coffee?” What is the speaker suggesting?",
    options: ["Buying coffee beans", "Going for a coffee together", "Making coffee at home", "Trying a new café alone"],
    answer: 1,
    explanation: "“Fancy …?” is an informal way to ask if someone would like to do something.",
  },
  {
    category: "Street English",
    prompt: "We were talking when Jake suddenly ____ with a funny story.",
    options: ["chipped in", "held on", "turned down", "made up"],
    answer: 0,
    explanation: "“Chip in” means to join a conversation by adding a comment or idea.",
  },
  {
    category: "Street English",
    prompt: "“I'll pop round after work.” What will the speaker do?",
    options: ["Visit briefly", "Call from work", "Finish work early", "Go shopping"],
    answer: 0,
    explanation: "“Pop round” is informal British English meaning to visit someone briefly.",
  },
  {
    category: "Street English",
    prompt: "Mia said she'd help, but she ____ at the last minute.",
    options: ["bailed", "bumped", "brought", "broke"],
    answer: 0,
    explanation: "“Bail” (or “bail on someone”) is informal: to cancel plans or leave someone when they expected your help.",
  },
  {
    category: "Street English",
    prompt: "“That new place is a bit pricey.” What does “pricey” mean?",
    options: ["Hard to find", "Quite expensive", "Very crowded", "Open late"],
    answer: 1,
    explanation: "“Pricey” is an informal way to say something is expensive.",
  },
  {
    category: "Professional English",
    prompt: "Which is the most professional way to ask a colleague to send a report?",
    options: ["Send me that report, okay?", "Could you send me the report when you have a chance?", "I need that report now.", "You should send the report."],
    answer: 1,
    explanation: "“Could you … when you have a chance?” is a polite, professional request.",
  },
  {
    category: "Professional English",
    prompt: "In a work email, what does “Please find attached the invoice” mean?",
    options: ["The invoice is included with the email", "The invoice is lost", "The invoice needs a signature", "The invoice will arrive later"],
    answer: 0,
    explanation: "“Attached” means a file has been included with an email. A more conversational alternative is “I've attached the invoice.”",
  },
  {
    category: "Professional English",
    prompt: "A teammate says, “Let's touch base next week.” What do they suggest?",
    options: ["Meet or speak briefly to share updates", "Start a new project", "Finish the work this week", "Contact a customer"],
    answer: 0,
    explanation: "“Touch base” is common workplace English meaning to make brief contact or check in.",
  },
  {
    category: "Professional English",
    prompt: "Which phrase politely disagrees in a meeting?",
    options: ["That's completely wrong.", "I see your point, though I have a slightly different view.", "No, listen to me.", "I don't like that idea."],
    answer: 1,
    explanation: "Acknowledge the other person's view, then state your own calmly and respectfully.",
  },
  {
    category: "Professional English",
    prompt: "Your manager asks you to “meet the deadline.” What do you need to do?",
    options: ["Finish the work by the agreed date", "Schedule another meeting", "Ask for a different task", "Send the work to a client"],
    answer: 0,
    explanation: "A deadline is the time or date by which a task should be completed.",
  },
  {
    category: "Professional English",
    prompt: "Which is a clear, professional way to end a work email?",
    options: ["Cheers mate!!!", "Please let me know if you have any questions.", "That's all from me I guess.", "Write back soon!"],
    answer: 1,
    explanation: "This polite closing invites a reply and works well in many professional emails.",
  },
  {
    category: "Past Tenses",
    prompt: "We ____ dinner when the phone rang.",
    options: ["had", "were having", "have had", "are having"],
    answer: 1,
    explanation: "Use the past continuous for an activity in progress when another past event happened.",
  },
  {
    category: "Past Tenses",
    prompt: "By the time I got to the station, the train ____.",
    options: ["left", "has left", "had left", "was leaving"],
    answer: 2,
    explanation: "Use the past perfect for an event that happened before another past event.",
  },
  {
    category: "Past Tenses",
    prompt: "I ____ my keys while I was walking home.",
    options: ["lost", "was losing", "had lost", "have lost"],
    answer: 0,
    explanation: "The past simple describes the completed event that happened during the longer walk.",
  },
  {
    category: "Past Tenses",
    prompt: "When we were children, we ____ at the park every Saturday.",
    options: ["used to play", "were used to play", "use to played", "had played"],
    answer: 0,
    explanation: "“Used to” describes a repeated past habit or situation that is no longer true.",
  },
  {
    category: "Past Tenses",
    prompt: "She ____ for two hours before she finally found the address.",
    options: ["had been looking", "has been looking", "was looked", "is looking"],
    answer: 0,
    explanation: "The past perfect continuous emphasizes an activity that continued up to a point in the past.",
  },
  {
    category: "Past Tenses",
    prompt: "I ____ Sam at the market yesterday; we had a nice chat.",
    options: ["was seeing", "have seen", "saw", "had been seeing"],
    answer: 2,
    explanation: "Use the past simple for a finished event at a specific past time, such as “yesterday.”",
  },
  {
    category: "Future Tenses",
    prompt: "Look at those dark clouds. It ____ soon.",
    options: ["will rain", "is going to rain", "rains", "would rain"],
    answer: 1,
    explanation: "Use “going to” for a prediction based on evidence you can see now.",
  },
  {
    category: "Future Tenses",
    prompt: "I think more people ____ from home in the future.",
    options: ["work", "are working", "will work", "worked"],
    answer: 2,
    explanation: "Use “will” for a prediction or opinion about the future.",
  },
  {
    category: "Future Tenses",
    prompt: "We ____ our cousins on Saturday; the tickets are already booked.",
    options: ["visit", "are visiting", "will have visited", "visited"],
    answer: 1,
    explanation: "The present continuous can describe a fixed future arrangement.",
  },
  {
    category: "Future Tenses",
    prompt: "This time tomorrow, I'll ____ over the Atlantic.",
    options: ["fly", "be flying", "have flown", "have been flying"],
    answer: 1,
    explanation: "Use the future continuous for an activity that will be in progress at a particular future time.",
  },
  {
    category: "Future Tenses",
    prompt: "By the end of the year, she ____ her training.",
    options: ["will complete", "will have completed", "is completing", "has completed"],
    answer: 1,
    explanation: "Use the future perfect for something that will be finished before a future time.",
  },
  {
    category: "Future Tenses",
    prompt: "Don't worry about the dishes. I ____ them for you.",
    options: ["am doing", "did", "will do", "have done"],
    answer: 2,
    explanation: "“Will” is often used for a decision or offer made at the moment of speaking.",
  },
  {
    category: "Vocabulary",
    prompt: "The instructions were brief, so I asked my manager to ____ them.",
    options: ["clarify", "assume", "persuade", "recognise"],
    answer: 0,
    explanation: "“Clarify” means to make something easier to understand by explaining it.",
  },
  {
    category: "Vocabulary",
    prompt: "The hotel staff were very ____ and helped us with every request.",
    options: ["considerate", "convenient", "ordinary", "similar"],
    answer: 0,
    explanation: "A considerate person thinks about other people's needs and feelings.",
  },
  {
    category: "Vocabulary",
    prompt: "We need to ____ the cost of the new equipment before approving it.",
    options: ["estimate", "achieve", "avoid", "attend"],
    answer: 0,
    explanation: "“Estimate” means to make an approximate calculation or judgement.",
  },
  {
    category: "Vocabulary",
    prompt: "The museum is ____ for its collection of modern art.",
    options: ["familiar", "famous", "likely", "capable"],
    answer: 1,
    explanation: "“Famous for” means widely known because of a particular feature or achievement.",
  },
  {
    category: "Vocabulary",
    prompt: "Please ____ your receipt in case you need to return the item.",
    options: ["preserve", "reserve", "deserve", "observe"],
    answer: 0,
    explanation: "“Preserve” means to keep something safe or in good condition.",
  },
  {
    category: "Grammar in context",
    prompt: "There isn't ____ milk left, so I'll buy some on the way home.",
    options: ["many", "much", "a few", "several"],
    answer: 1,
    explanation: "Use “much” with uncountable nouns such as “milk,” especially in negative sentences.",
  },
  {
    category: "Grammar in context",
    prompt: "We decided ____ a taxi because it was getting late.",
    options: ["take", "taking", "to take", "taken"],
    answer: 2,
    explanation: "“Decide” is followed by a to-infinitive: “decide to do something.”",
  },
  {
    category: "Grammar in context",
    prompt: "The new sports centre ____ by the mayor next month.",
    options: ["will open", "will be opened", "has opened", "is opening it"],
    answer: 1,
    explanation: "Use the future passive, “will be” plus a past participle, when the focus is on what happens to something.",
  },
  {
    category: "Grammar in context",
    prompt: "You ____ have told me you were running late; I could have waited.",
    options: ["should", "must", "can", "may"],
    answer: 0,
    explanation: "“Should have” + past participle expresses regret or criticism about something that did not happen.",
  },
  {
    category: "Grammar in context",
    prompt: "If I ____ closer to the office, I would cycle to work.",
    options: ["live", "lived", "will live", "have lived"],
    answer: 1,
    explanation: "Use the second conditional, if + past simple and would + verb, for an imagined present situation.",
  },
  {
    category: "Grammar in context",
    type: "input",
    prompt: "I ____ in this town since 2020.",
    acceptedAnswers: ["have lived", "have been living"],
    explanation: "Use the present perfect or present perfect continuous with “since” for a situation that started in the past and continues now.",
  },
  {
    category: "Grammar in context",
    type: "input",
    prompt: "If she ____ earlier, she wouldn't have missed the bus.",
    acceptedAnswers: ["had left"],
    explanation: "Use the past perfect in the if-clause of a third conditional: if + past perfect, would have + past participle.",
  },
  {
    category: "Grammar in context",
    type: "input",
    prompt: "This bridge ____ in the nineteenth century.",
    acceptedAnswers: ["was built"],
    explanation: "Use the past simple passive, “was” plus a past participle, for an action done to the bridge in the past.",
  },
  {
    category: "Grammar in context",
    type: "input",
    prompt: "He asked me what time the shop ____.",
    acceptedAnswers: ["closed"],
    explanation: "Reported questions use statement word order. The past simple “closed” fits the reported question.",
  },
  {
    category: "Grammar in context",
    type: "input",
    prompt: "You ____ wear a seat belt; it's the law.",
    acceptedAnswers: ["must", "have to"],
    explanation: "Use “must” or “have to” to express a strong obligation.",
  },
  {
    category: "Grammar in context",
    type: "reorder",
    prompt: "Put the words in the correct order to make a question.",
    wordBank: ["you", "where", "do", "live"],
    acceptedAnswers: ["where do you live"],
    explanation: "In a present simple question, put the question word first, then “do,” the subject, and the main verb.",
  },
  {
    category: "Grammar in context",
    type: "reorder",
    prompt: "Put the words in the correct order to make a sentence.",
    wordBank: ["never", "has", "she", "abroad", "travelled"],
    acceptedAnswers: ["she has never travelled abroad", "she has never traveled abroad"],
    explanation: "In the present perfect, place “never” between “has” and the past participle.",
  },
  {
    category: "Grammar in context",
    type: "correction",
    prompt: "Find and correct the grammar mistake: “He don't like getting up early.”",
    acceptedAnswers: ["he doesn't like getting up early", "he does not like getting up early"],
    explanation: "With “he” in the present simple negative, use “doesn't” (or “does not”) plus the base verb.",
  },
  {
    category: "Grammar in context",
    type: "correction",
    prompt: "Find and correct the grammar mistake: “We have seen that film last night.”",
    acceptedAnswers: ["we saw that film last night", "we watched that film last night"],
    explanation: "Use the past simple with a finished time expression such as “last night.”",
  },
  {
    category: "Street English",
    prompt: "Your friend says, “I'm just popping to the shops.” What are they doing?",
    options: ["Going quickly to the shops", "Closing the shops", "Looking for a new shop", "Working at the shops"],
    answer: 0,
    explanation: "“Pop to” is informal British English meaning to go somewhere briefly, usually nearby.",
  },
  {
    category: "Street English",
    prompt: "“No worries, I'll sort it out.” What does the speaker mean?",
    options: ["They'll fix or arrange it", "They'll worry about it later", "They don't understand it", "They'll ask someone else"],
    answer: 0,
    explanation: "“Sort something out” means to deal with a problem or make arrangements.",
  },
  {
    category: "Street English",
    prompt: "A friend says, “I'm up for a film tonight.” What do they mean?",
    options: ["They are willing to watch a film", "They have already seen the film", "They need to leave early", "They want to make a film"],
    answer: 0,
    explanation: "“Be up for something” is informal English meaning to be interested in or willing to do it.",
  },
  {
    category: "Street English",
    prompt: "“That joke cracked me up.” How did the speaker react?",
    options: ["They found it very funny", "They didn't hear it", "They felt offended", "They told it again"],
    answer: 0,
    explanation: "“Crack someone up” is informal English meaning to make someone laugh a lot.",
  },
  {
    category: "Street English",
    prompt: "Your friend says, “Let's call it a day.” What are they suggesting?",
    options: ["Stop working for now", "Make a phone call", "Choose a date", "Work through the night"],
    answer: 0,
    explanation: "“Call it a day” means to stop working on something, usually until later.",
  },
  {
    category: "Professional English",
    prompt: "A client asks for a date you can't promise. What is the most professional reply?",
    options: ["I'll confirm the date once I've checked the schedule.", "That's not my problem.", "It'll probably be fine, I guess.", "You can decide the date yourself."],
    answer: 0,
    explanation: "This response is clear and polite while avoiding a promise before checking the facts.",
  },
  {
    category: "Professional English",
    prompt: "Which phrase is best for asking a colleague to explain a point?",
    options: ["Could you expand on that point?", "Say that again, I wasn't listening.", "What are you even talking about?", "You need to explain yourself."],
    answer: 0,
    explanation: "“Could you expand on that point?” is a polite way to ask for more detail in a meeting.",
  },
  {
    category: "Professional English",
    prompt: "In a project update, what does “We are on track” mean?",
    options: ["The project is progressing as planned", "The project has been cancelled", "The team needs a new plan", "The project is over budget"],
    answer: 0,
    explanation: "“On track” means progressing according to the expected plan or schedule.",
  },
  {
    category: "Professional English",
    prompt: "Which is the clearest way to ask for feedback on a draft?",
    options: ["Could you share your feedback on the draft by Thursday?", "Tell me if it's bad.", "I need your thoughts whenever.", "You should read this now."],
    answer: 0,
    explanation: "This request is polite and includes a clear deadline.",
  },
  {
    category: "Professional English",
    prompt: "A coworker says, “I'll take that on board.” What will they do?",
    options: ["Consider what was suggested", "Take someone to a meeting", "Reject the suggestion immediately", "Add the task to a boat"],
    answer: 0,
    explanation: "“Take something on board” means to consider and remember advice or feedback.",
  },
  {
    category: "Past Tenses",
    prompt: "While I ____ for the bus, I bumped into an old classmate.",
    options: ["waited", "was waiting", "have waited", "had waited"],
    answer: 1,
    explanation: "The past continuous describes the activity in progress when the shorter event happened.",
  },
  {
    category: "Past Tenses",
    prompt: "He couldn't get into the house because he ____ his keys at work.",
    options: ["left", "was leaving", "had left", "has left"],
    answer: 2,
    explanation: "The past perfect shows that leaving the keys happened before he couldn't get into the house.",
  },
  {
    category: "Past Tenses",
    prompt: "They ____ in Madrid for three years before they moved to Lisbon.",
    options: ["lived", "have lived", "were living", "had lived"],
    answer: 3,
    explanation: "Use the past perfect for a situation that continued up to another point in the past.",
  },
  {
    category: "Past Tenses",
    prompt: "I ____ the report when my computer suddenly shut down.",
    options: ["was writing", "have written", "had written", "write"],
    answer: 0,
    explanation: "The past continuous shows that writing was in progress when the computer shut down.",
  },
  {
    category: "Past Tenses",
    prompt: "She ____ the email before she noticed the attachment was missing.",
    options: ["sent", "had sent", "was sending", "has sent"],
    answer: 1,
    explanation: "The past perfect marks the email being sent as the earlier of two past events.",
  },
  {
    category: "Future Tenses",
    prompt: "The train ____ at 8:15 tomorrow morning.",
    options: ["is leaving", "left", "has left", "will have left"],
    answer: 0,
    explanation: "The present continuous can describe a scheduled or arranged future event.",
  },
  {
    category: "Future Tenses",
    prompt: "By the time you arrive, we ____ dinner.",
    options: ["will finish", "will have finished", "are finishing", "finished"],
    answer: 1,
    explanation: "Use the future perfect for an action that will be complete before a future time.",
  },
  {
    category: "Future Tenses",
    prompt: "This time next week, they ____ on a beach in Greece.",
    options: ["relaxed", "will relax", "will be relaxing", "have relaxed"],
    answer: 2,
    explanation: "The future continuous describes an activity that will be in progress at a specific future time.",
  },
  {
    category: "Future Tenses",
    prompt: "I'm sure you ____ the new teacher; she's very friendly.",
    options: ["are liking", "liked", "will like", "have liked"],
    answer: 2,
    explanation: "Use “will” for a prediction or opinion about the future.",
  },
  {
    category: "Future Tenses",
    prompt: "We ____ the electrician at 10 tomorrow; the appointment is confirmed.",
    options: ["meet", "are meeting", "will have met", "met"],
    answer: 1,
    explanation: "The present continuous is commonly used for a confirmed future arrangement.",
  },
];

const wordGameWords = [
  { word: "cat", clue: "A small pet that purrs and likes to chase mice.", context: "Our ____ sleeps on the sofa every afternoon.", difficulty: 1 },
  { word: "sun", clue: "The bright star that gives Earth light and warmth.", context: "The ____ came out after the rain stopped.", difficulty: 1 },
  { word: "hat", clue: "Something you wear on your head.", context: "He put on his ____ before going outside.", difficulty: 1 },
  { word: "map", clue: "A drawing that helps you find your way.", context: "We used a ____ to find the museum.", difficulty: 1 },
  { word: "red", clue: "The colour of a ripe tomato.", context: "She wore a ____ coat on the cold day.", difficulty: 1 },
  { word: "book", clue: "You read it, and it has pages.", context: "I borrowed a ____ from the library.", difficulty: 2 },
  { word: "milk", clue: "A white drink that comes from cows.", context: "Would you like some ____ in your tea?", difficulty: 2 },
  { word: "rain", clue: "Water that falls from clouds.", context: "Take an umbrella because the ____ is getting heavier.", difficulty: 2 },
  { word: "fish", clue: "An animal that lives and swims in water.", context: "We saw a colourful ____ in the aquarium.", difficulty: 2 },
  { word: "warm", clue: "A little hot, but still comfortable.", context: "The soup is still ____ , so you can eat it.", difficulty: 2 },
  { word: "happy", clue: "Feeling pleased or glad.", context: "The good news made everyone ____.", difficulty: 3 },
  { word: "quiet", clue: "Making very little noise.", context: "Please be ____ while the baby is sleeping.", difficulty: 3 },
  { word: "smile", clue: "A happy expression on your face.", context: "She gave me a friendly ____ when I arrived.", difficulty: 3 },
  { word: "clean", clue: "Not dirty.", context: "We need to keep the kitchen ____ after cooking.", difficulty: 3 },
  { word: "brave", clue: "Not afraid to face something difficult.", context: "It was ____ of him to speak in front of everyone.", difficulty: 3 },
  { word: "reliable", clue: "A person you can trust to do what they promise.", context: "I can always ____ Maya to arrive on time.", difficulty: 4 },
  { word: "crowded", clue: "A place full of people, with little room to move.", context: "The bus was so ____ that we had to stand.", difficulty: 4 },
  { word: "clarify", clue: "To make an idea or instruction easier to understand.", context: "Could you ____ what time the meeting starts?", difficulty: 4 },
  { word: "improve", clue: "To become or make something better.", context: "She practises every day to ____ her English.", difficulty: 4 },
  { word: "accurate", clue: "Correct and without mistakes.", context: "Please check that the information in the form is ____.", difficulty: 4 },
  { word: "estimate", clue: "To make an approximate calculation or judgement.", context: "We need to ____ how long the journey will take.", difficulty: 5 },
  { word: "delighted", clue: "Very pleased and happy about something.", context: "She was ____ when she heard she had passed the exam.", difficulty: 5 },
  { word: "affordable", clue: "Not too expensive; within your budget.", context: "We're looking for an ____ hotel near the station.", difficulty: 5 },
  { word: "confusing", clue: "Difficult to understand or follow.", context: "The directions were ____ so we got lost.", difficulty: 5 },
  { word: "considerate", clue: "Careful not to upset or inconvenience other people.", context: "It was ____ of you to call and let us know you'd be late.", difficulty: 5 },
  { word: "dog", clue: "A popular pet that barks and enjoys walks.", context: "The ____ wagged its tail when I came home.", difficulty: 1 },
  { word: "pen", clue: "You use it to write with ink.", context: "I borrowed a ____ to fill in the form.", difficulty: 1 },
  { word: "cup", clue: "A small container used for drinking.", context: "Would you like a ____ of tea?", difficulty: 1 },
  { word: "bus", clue: "A large vehicle that carries passengers around town.", context: "We took the ____ to the city centre.", difficulty: 1 },
  { word: "key", clue: "A small object used to open a lock.", context: "I can't find the ____ to the front door.", difficulty: 1 },
  { word: "tree", clue: "A tall plant with a trunk and branches.", context: "We sat under the ____ to get some shade.", difficulty: 2 },
  { word: "star", clue: "A bright point of light seen in the night sky.", context: "We could see one bright ____ above the hills.", difficulty: 2 },
  { word: "cake", clue: "A sweet baked food often served at celebrations.", context: "They made a chocolate ____ for her birthday.", difficulty: 2 },
  { word: "shoe", clue: "You wear one on each foot when you go outside.", context: "One of my ____ is missing its lace.", difficulty: 2 },
  { word: "boat", clue: "A small vehicle that travels across water.", context: "We crossed the lake in a ____.", difficulty: 2 },
  { word: "chair", clue: "A piece of furniture you sit on.", context: "Please pull up a ____ and join us.", difficulty: 3 },
  { word: "bread", clue: "A food made from flour, often used for sandwiches.", context: "Could you buy a loaf of ____ on your way home?", difficulty: 3 },
  { word: "cloud", clue: "A white or grey shape in the sky made of water droplets.", context: "A dark ____ covered the sun.", difficulty: 3 },
  { word: "phone", clue: "A device you use to call or message people.", context: "My ____ rang while I was having dinner.", difficulty: 3 },
  { word: "green", clue: "The colour of grass and many leaves.", context: "The garden looks bright and ____ in spring.", difficulty: 3 },
  { word: "journey", clue: "The act of travelling from one place to another.", context: "The train ____ takes about two hours.", difficulty: 4 },
  { word: "popular", clue: "Liked or enjoyed by many people.", context: "That café is ____ with students at lunchtime.", difficulty: 4 },
  { word: "protect", clue: "To keep someone or something safe from harm.", context: "Wear a hat to ____ your head from the sun.", difficulty: 4 },
  { word: "patient", clue: "Able to wait calmly without becoming annoyed.", context: "The teacher was ____ while we practised the new words.", difficulty: 4 },
  { word: "curious", clue: "Wanting to learn or know more about something.", context: "The child was ____ about how the machine worked.", difficulty: 4 },
  { word: "confident", clue: "Feeling sure about your abilities or decisions.", context: "After practising, she felt more ____ speaking English.", difficulty: 5 },
  { word: "convenient", clue: "Easy to use or suitable for your needs.", context: "Online payment is a ____ way to pay the bill.", difficulty: 5 },
  { word: "recognise", clue: "To know someone or something because you have seen it before.", context: "I didn't ____ him at first because he had a beard.", difficulty: 5 },
  { word: "valuable", clue: "Worth a lot of money or very useful and important.", context: "The guide gave us ____ advice about the city.", difficulty: 5 },
  { word: "successful", clue: "Achieving what you wanted or planned to do.", context: "The event was ____ and everyone enjoyed it.", difficulty: 5 },
];

const categories = [
  {
    id: "mixed",
    name: "Mixed practice",
    description: "A little of everything",
    icon: "✳",
    filter: () => true,
  },
  {
    id: "focus",
    name: "Focus on my weak spots",
    description: "A round picked from your answers",
    icon: "◎",
    filter: (question) => getFocusCategoryNames().includes(question.category),
  },
  {
    id: "street",
    name: "Street English",
    description: "Real-life phrases & phrasal verbs",
    icon: "☕",
    filter: (question) => question.category === "Street English",
  },
  {
    id: "professional",
    name: "Professional English",
    description: "Work, meetings & emails",
    icon: "↗",
    filter: (question) => question.category === "Professional English",
  },
  {
    id: "past",
    name: "Past tenses",
    description: "Talk about what happened",
    icon: "↶",
    filter: (question) => question.category === "Past Tenses",
  },
  {
    id: "future",
    name: "Future tenses",
    description: "Plans, predictions & more",
    icon: "→",
    filter: (question) => question.category === "Future Tenses",
  },
  {
    id: "vocabulary",
    name: "Vocabulary & grammar",
    description: "Words, structures & usage",
    icon: "Aa",
    filter: (question) => ["Vocabulary", "Grammar in context"].includes(question.category),
  },
  {
    id: "grammar",
    name: "Grammar in context",
    description: "Choose, type, reorder, and correct",
    icon: "Aa",
    filter: (question) => question.category === "Grammar in context",
  },
];

const STORAGE_KEY = "quick-english-scores-v1";
const MASTERY_STORAGE_KEY = "quick-english-mastery-v1";
const MISSED_QUESTIONS_STORAGE_KEY = "quick-english-missed-questions-v1";
const PRACTICE_DATES_STORAGE_KEY = "quick-english-practice-dates-v1";
const WORD_GAME_PROGRESS_STORAGE_KEY = "quick-english-word-game-progress-v1";
const QUESTION_CATEGORIES = [...new Set(questions.map((question) => question.category))];
const ROUND_SIZE = 5;
const OPTION_LETTERS = ["A", "B", "C", "D"];
const app = document.querySelector("#app");
const homeLinks = document.querySelectorAll("[data-home]");

let stage = "home";
let round = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let mistakes = [];
let selectedAnswer = null;
let storageAvailable = true;
let savedScores = loadScores();
let mastery = loadMastery();
let missedQuestions = loadMissedQuestions();
let practiceDates = loadPracticeDates();
let selectedCategory = "mixed";
let roundCategory = categories[0];
let answerHistory = [];
let speechRequestId = 0;
let speaking = false;
let speechRate = 1;
let wordGame = null;
let wordGameTimerId = null;
const WORD_GAME_DURATION = 45;
let wordGameProgress = loadWordGameProgress();

function stopSpeech() {
  speechRequestId += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speaking = false;
}

function setSpeechStatus(message) {
  const status = app.querySelector("#speech-status");
  if (status) status.textContent = message;
}

function toggleQuestionSpeech(button) {
  if (speaking) {
    stopSpeech();
    button.textContent = "🔊 Read aloud";
    button.setAttribute("aria-pressed", "false");
    setSpeechStatus("Audio stopped.");
    return;
  }

  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    setSpeechStatus("Read aloud isn't supported by this browser.");
    return;
  }

  const question = round[currentIndex];
  const utterance = new SpeechSynthesisUtterance(question.prompt);
  const requestId = ++speechRequestId;
  utterance.lang = "en-US";
  utterance.rate = speechRate;
  utterance.onend = () => {
    if (requestId !== speechRequestId) return;
    speaking = false;
    button.textContent = "🔊 Read aloud";
    button.setAttribute("aria-pressed", "false");
    setSpeechStatus("");
  };
  utterance.onerror = () => {
    if (requestId !== speechRequestId) return;
    speaking = false;
    button.textContent = "🔊 Read aloud";
    button.setAttribute("aria-pressed", "false");
    setSpeechStatus("Audio couldn't be played. Please try again.");
  };

  try {
    window.speechSynthesis.cancel();
    speaking = true;
    button.textContent = "■ Stop audio";
    button.setAttribute("aria-pressed", "true");
    setSpeechStatus("Reading the question.");
    window.speechSynthesis.speak(utterance);
  } catch {
    speaking = false;
    button.textContent = "🔊 Read aloud";
    button.setAttribute("aria-pressed", "false");
    setSpeechStatus("Audio couldn't be played. Please try again.");
  }
}

function loadScores() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (entry) =>
        Number.isFinite(entry.score) &&
        Number.isFinite(entry.correct) &&
        Number.isFinite(entry.total) &&
        typeof entry.date === "string",
    );
  } catch {
    storageAvailable = false;
    return [];
  }
}

function localDateKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function loadPracticeDates() {
  try {
    const stored = window.localStorage.getItem(PRACTICE_DATES_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return [...new Set(parsed.filter((date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)))].sort().reverse();
      }
    }
    return [...new Set(savedScores.map((entry) => localDateKey(entry.date)).filter(Boolean))].sort().reverse();
  } catch {
    storageAvailable = false;
    return [];
  }
}

function recordPracticeDay() {
  practiceDates = [...new Set([localDateKey(), ...practiceDates])].sort().reverse().slice(0, 365);
  try {
    window.localStorage.setItem(PRACTICE_DATES_STORAGE_KEY, JSON.stringify(practiceDates));
  } catch {
    storageAvailable = false;
  }
}

function loadMastery() {
  try {
    const stored = window.localStorage.getItem(MASTERY_STORAGE_KEY);
    if (!stored) return importLegacyMastery();

    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    return Object.fromEntries(
      QUESTION_CATEGORIES.flatMap((category) => {
        const stats = parsed[category];
        if (
          !stats ||
          !Number.isInteger(stats.correct) ||
          !Number.isInteger(stats.total) ||
          stats.correct < 0 ||
          stats.total < stats.correct
        ) {
          return [];
        }
        return [[category, { correct: stats.correct, total: stats.total }]];
      }),
    );
  } catch {
    storageAvailable = false;
    return {};
  }
}

function loadMissedQuestions() {
  try {
    const stored = window.localStorage.getItem(MISSED_QUESTIONS_STORAGE_KEY);
    if (!stored) return [];
    const prompts = JSON.parse(stored);
    if (!Array.isArray(prompts)) return [];
    const savedPrompts = new Set(prompts.filter((prompt) => typeof prompt === "string"));
    return questions.filter((question) => savedPrompts.has(question.prompt));
  } catch {
    storageAvailable = false;
    return [];
  }
}

function saveMissedQuestions() {
  try {
    window.localStorage.setItem(
      MISSED_QUESTIONS_STORAGE_KEY,
      JSON.stringify(missedQuestions.map((question) => question.prompt)),
    );
  } catch {
    storageAvailable = false;
  }
}

function loadWordGameProgress() {
  try {
    const stored = window.localStorage.getItem(WORD_GAME_PROGRESS_STORAGE_KEY);
    if (!stored) return { level: 1, bestLevel: 0, previousWord: "" };
    const parsed = JSON.parse(stored);
    return {
      level: Number.isInteger(parsed.level) && parsed.level > 0 ? parsed.level : 1,
      bestLevel: Number.isInteger(parsed.bestLevel) && parsed.bestLevel >= 0 ? parsed.bestLevel : 0,
      previousWord: typeof parsed.previousWord === "string" ? parsed.previousWord : "",
    };
  } catch {
    storageAvailable = false;
    return { level: 1, bestLevel: 0, previousWord: "" };
  }
}

function saveWordGameProgress() {
  try {
    window.localStorage.setItem(WORD_GAME_PROGRESS_STORAGE_KEY, JSON.stringify(wordGameProgress));
  } catch {
    storageAvailable = false;
  }
}

function importLegacyMastery() {
  const imported = {};
  for (const entry of savedScores) {
    const category = entry.category === "Everyday English" ? "Street English" : entry.category;
    if (!QUESTION_CATEGORIES.includes(category) || entry.total <= 0) continue;

    const stats = imported[category] || { correct: 0, total: 0 };
    stats.correct += entry.correct;
    stats.total += entry.total;
    imported[category] = stats;
  }
  return imported;
}

function saveMastery() {
  for (const answer of answerHistory) {
    const stats = mastery[answer.category] || { correct: 0, total: 0 };
    stats.total += 1;
    if (answer.correct) stats.correct += 1;
    mastery[answer.category] = stats;
  }

  try {
    window.localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(mastery));
  } catch {
    storageAvailable = false;
  }
}

function saveScore(result) {
  savedScores = [result, ...savedScores].slice(0, 10);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedScores));
  } catch {
    storageAvailable = false;
  }
}

function categoryStats() {
  return QUESTION_CATEGORIES.flatMap((name) => {
    const stats = mastery[name];
    if (!stats?.total) return [];
    return [
      {
        name,
        correct: stats.correct,
        total: stats.total,
        accuracy: Math.round((stats.correct / stats.total) * 100),
      },
    ];
  }).sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
}

function weakCategoryStats() {
  return categoryStats().filter((stats) => stats.total >= ROUND_SIZE && stats.accuracy < 70);
}

function getFocusCategoryNames() {
  const weak = weakCategoryStats();
  if (weak.length) return weak.map((stats) => stats.name);

  const practiced = categoryStats();
  if (!practiced.length) return QUESTION_CATEGORIES;

  const lowestAccuracy = practiced[0].accuracy;
  return practiced
    .filter((stats) => stats.accuracy <= lowestAccuracy + 10)
    .map((stats) => stats.name);
}

function categoryPracticeTip(name) {
  if (name === "Street English") {
    return "Review informal phrases and phrasal verbs in everyday conversations.";
  }
  if (name === "Professional English") {
    return "Practise polite requests, meeting language, and clear work emails.";
  }
  if (name === "Past Tenses") {
    return "Review when to use the past simple, continuous, and perfect.";
  }
  if (name === "Future Tenses") {
    return "Practise choosing future forms for plans, predictions, and events in progress.";
  }
  if (name === "Vocabulary") return "Review word meaning and common word combinations.";
  if (name === "Grammar in context") return "Practise choosing grammar that fits the sentence.";
  return "Practise useful words and grammar in everyday situations.";
}

function renderCategoryRadar(stats) {
  const chartSize = { width: 400, height: 350, centerX: 200, centerY: 166, radius: 103 };
  const statByCategory = new Map(stats.map((entry) => [entry.name, entry]));
  const pointsAt = (value, index, radius = chartSize.radius) => {
    const angle = (-90 + (360 / QUESTION_CATEGORIES.length) * index) * (Math.PI / 180);
    const distance = radius * value;
    return {
      x: chartSize.centerX + Math.cos(angle) * distance,
      y: chartSize.centerY + Math.sin(angle) * distance,
    };
  };
  const polygonPoints = (value) =>
    QUESTION_CATEGORIES.map((_, index) => {
      const point = pointsAt(value, index);
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    }).join(" ");
  const labels = ["Vocabulary", "Street English", "Grammar", "Professional", "Past Tenses", "Future Tenses"];
  const labelPositions = QUESTION_CATEGORIES.map((_, index) => pointsAt(1, index, 137));
  const axisLabels = labels
    .map((label, index) => {
      const point = labelPositions[index];
      const anchor = point.x < chartSize.centerX - 20 ? "end" : point.x > chartSize.centerX + 20 ? "start" : "middle";
      return `<text class="mastery-radar-label" x="${point.x.toFixed(1)}" y="${point.y.toFixed(1)}" text-anchor="${anchor}">${label}</text>`;
    })
    .join("");
  const grid = [0.2, 0.4, 0.6, 0.8, 1]
    .map((level) => `<polygon class="mastery-radar-grid" points="${polygonPoints(level)}" />`)
    .join("");
  const axes = QUESTION_CATEGORIES.map((_, index) => {
    const point = pointsAt(1, index);
    return `<line class="mastery-radar-axis" x1="${chartSize.centerX}" y1="${chartSize.centerY}" x2="${point.x.toFixed(1)}" y2="${point.y.toFixed(1)}" />`;
  }).join("");
  const values = QUESTION_CATEGORIES.map((category, index) => {
    const stat = statByCategory.get(category);
    return pointsAt(stat ? stat.accuracy / 100 : 0, index);
  });
  const dataPoints = values.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
  const markers = QUESTION_CATEGORIES.map((category, index) => {
    const stat = statByCategory.get(category);
    if (!stat) return "";
    return `<circle class="mastery-radar-marker" cx="${values[index].x.toFixed(1)}" cy="${values[index].y.toFixed(1)}" r="4"><title>${escapeHtml(category)}: ${stat.accuracy}% (${stat.correct}/${stat.total})</title></circle>`;
  }).join("");
  const legend = QUESTION_CATEGORIES.map((category) => {
    const stat = statByCategory.get(category);
    return `
      <li>
        <span>${escapeHtml(category)}</span>
        <strong>${stat ? `${stat.accuracy}%` : "—"}</strong>
      </li>
    `;
  }).join("");
  const totalAnswers = stats.reduce((total, entry) => total + entry.total, 0);

  return `
    <div class="mastery-radar-layout">
      <svg class="mastery-radar" viewBox="0 0 ${chartSize.width} ${chartSize.height}" role="img" aria-label="Accuracy by question category. ${stats.length} of ${QUESTION_CATEGORIES.length} categories practised, ${totalAnswers} answers tracked.">
        ${grid}
        ${axes}
        <polygon class="mastery-radar-shape" points="${dataPoints}" />
        ${markers}
        ${axisLabels}
      </svg>
      <ul class="mastery-radar-legend" aria-label="Category accuracy">${legend}</ul>
    </div>
  `;
}

function renderLearningSnapshot() {
  const stats = categoryStats();
  if (!stats.length) {
    return `
      <section class="mastery-panel" aria-labelledby="mastery-heading">
        <div class="mastery-heading">
          <div class="mastery-icon" aria-hidden="true">◎</div>
          <div>
            <p class="card-label">Your learning snapshot</p>
            <h2 id="mastery-heading">Your practice plan starts here</h2>
          </div>
        </div>
        <p class="mastery-intro">Finish a round in any category and we'll track your answers, show what you're doing well, and suggest what to practise next.</p>
        <div class="mastery-chart">
          <div class="mastery-chart-heading">
            <strong>Category attributes</strong>
            <span>Accuracy · all-time</span>
          </div>
          ${renderCategoryRadar(stats)}
        </div>
        <p class="mastery-method">We look at at least ${ROUND_SIZE} answers in a category before flagging it as an area to practise.</p>
      </section>
    `;
  }

  const weakNames = new Set(weakCategoryStats().map((entry) => entry.name));
  const rows = stats
    .map((entry) => {
      const needsPractice = weakNames.has(entry.name);
      const status = needsPractice
        ? "Needs practice"
        : entry.total < ROUND_SIZE
          ? "Still learning"
          : "Strong so far";
      const tip = needsPractice ? categoryPracticeTip(entry.name) : "";

      return `
        <article class="mastery-row">
          <div class="mastery-row-top">
            <div>
              <strong>${escapeHtml(entry.name)}</strong>
              <span class="mastery-status${needsPractice ? " needs-practice" : ""}">${status}</span>
            </div>
            <span class="mastery-score">${entry.correct}/${entry.total} · ${entry.accuracy}%</span>
          </div>
          <div class="mastery-track" role="progressbar" aria-label="${escapeHtml(`${entry.name} accuracy`)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${entry.accuracy}">
            <span class="${needsPractice ? "needs-practice" : ""}" style="width: ${entry.accuracy}%"></span>
          </div>
          ${tip ? `<p class="mastery-tip">${escapeHtml(tip)}</p>` : ""}
        </article>
      `;
    })
    .join("");

  const weak = weakCategoryStats();
  const recommendation = weak.length
    ? `Your answers show that ${weak.map((entry) => entry.name).join(" and ")} could use more practice. Choose “Focus on my weak spots” for a round with questions from those areas.`
    : "No category is consistently below 70% yet. Keep practising; your focus round will revisit your lowest-scoring areas.";

  return `
    <section class="mastery-panel" aria-labelledby="mastery-heading">
      <div class="mastery-heading">
        <div class="mastery-icon" aria-hidden="true">◎</div>
        <div>
          <p class="card-label">Your learning snapshot</p>
          <h2 id="mastery-heading">Know what to practise next</h2>
        </div>
      </div>
      <p class="mastery-intro">${escapeHtml(recommendation)}</p>
      <div class="mastery-chart">
        <div class="mastery-chart-heading">
          <strong>Category attributes</strong>
          <span>Accuracy · all-time</span>
        </div>
        ${renderCategoryRadar(stats)}
      </div>
      <div class="mastery-list">${rows}</div>
      <p class="mastery-method">Based on all your saved answers. A category needs at least ${ROUND_SIZE} answers before it's flagged for extra practice.</p>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderHome() {
  stage = "home";
  if (selectedCategory === "review" && !missedQuestions.length) selectedCategory = "mixed";
  const bestScore = savedScores.reduce((best, entry) => Math.max(best, entry.score), 0);
  const recentProgress = getRecentProgress();
  const scoreRows = savedScores
    .slice(0, 4)
    .map(
      (entry) => `
        <li>
          <span>${escapeHtml(entry.category || "Mixed practice")} · ${escapeHtml(formatDate(entry.date))} · ${entry.correct}/${entry.total} correct</span>
          <strong>${entry.score} pts</strong>
        </li>
      `,
    )
    .join("");
  const reviewCategory = {
    id: "review",
    name: "Review missed questions",
    description: `${missedQuestions.length} ${missedQuestions.length === 1 ? "question" : "questions"} to practise again`,
    icon: "↻",
  };
  const practiceCategories = missedQuestions.length ? [...categories, reviewCategory] : categories;

  app.innerHTML = `
    <section class="home-layout" aria-labelledby="hero-title">
      <div class="hero-copy-block">
        <div class="eyebrow"><span class="eyebrow-star" aria-hidden="true">✳</span> Your daily English break</div>
        <h1 class="hero-title" id="hero-title">A little practice.<br /><em>A lot of progress.</em></h1>
        <p class="hero-copy">Practise the English you need, from natural everyday conversations to workplace communication and past and future tenses.</p>
        <button class="button-primary" type="button" data-action="start">
          Start ${escapeHtml(currentCategory().name)} <span class="button-arrow" aria-hidden="true">→</span>
        </button>
        <p class="hero-note">5 questions · About 2 minutes · No pressure</p>
      </div>
      <aside class="dashboard-card" aria-label="Your quiz progress">
        <p class="card-label">Your progress</p>
        <div class="stats-row">
          <div class="stat-box"><span class="stat-number">${bestScore}</span><span class="stat-caption">Best score</span></div>
          <div class="stat-box"><span class="stat-number">${savedScores.length}</span><span class="stat-caption">Rounds played</span></div>
          <div class="stat-box"><span class="stat-number">${recentProgress.accuracy === null ? "—" : `${recentProgress.accuracy}%`}</span><span class="stat-caption">Recent accuracy · ${Math.min(savedScores.length, 5)} rounds</span></div>
          <div class="stat-box"><span class="stat-number">${recentProgress.streak}</span><span class="stat-caption">${recentProgress.streak === 1 ? "Day" : "Days"} in a row</span></div>
        </div>
        ${
          scoreRows
            ? `<ul class="score-list" aria-label="Recent scores">${scoreRows}</ul>`
            : `<p class="empty-scores">Your scores will show up here after your first round.</p>`
        }
        ${
          storageAvailable
            ? ""
            : '<p class="storage-note" role="status">Some progress could not be saved in this browser session.</p>'
        }
      </aside>
      <section class="category-picker" aria-labelledby="category-heading">
        <div class="category-picker-heading">
          <div>
            <p class="card-label">Choose your practice</p>
            <h2 id="category-heading">What would you like to work on?</h2>
          </div>
          <span>Pick a category to get started</span>
        </div>
        <div class="category-grid">
          ${practiceCategories
            .map(
              (category) => `
                <button
                  class="category-option${category.id === selectedCategory ? " selected" : ""}"
                  type="button"
                  data-category="${category.id}"
                  aria-pressed="${category.id === selectedCategory}"
                >
                  <span class="category-icon" aria-hidden="true">${category.icon}</span>
                  <span class="category-option-copy">
                    <strong>${escapeHtml(category.name)}</strong>
                    <span>${escapeHtml(category.id === "focus" ? focusCategoryDescription() : category.description)}</span>
                  </span>
                  <span class="category-check" aria-hidden="true">${category.id === selectedCategory ? "✓" : ""}</span>
                </button>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="word-game-promo" aria-labelledby="word-game-heading">
        <div class="word-game-promo-icon" aria-hidden="true">✦</div>
        <div class="word-game-promo-copy">
          <p class="card-label">A word-guessing game</p>
          <h2 id="word-game-heading">Can you find the word?</h2>
          <p>Start with short, easy words. Each solved level brings a harder word, 15 letter choices, and less time as you advance.</p>
          <span class="word-game-best">${wordGameProgress.bestLevel ? `Best run: Level ${wordGameProgress.bestLevel}` : "Best run: Not started"}</span>
        </div>
        <button class="button-primary" type="button" data-action="start-word-game">
          ${wordGameProgress.level > 1 ? `Continue Level ${wordGameProgress.level}` : "Play Word Hunt"} <span class="button-arrow" aria-hidden="true">→</span>
        </button>
      </section>
      ${renderLearningSnapshot()}
    </section>
  `;
}

function getRecentProgress() {
  const recentRounds = savedScores.slice(0, 5);
  const totalAnswers = recentRounds.reduce((total, entry) => total + entry.total, 0);
  const totalCorrect = recentRounds.reduce((total, entry) => total + entry.correct, 0);
  const playedDates = practiceDates;
  const dayNumber = (dateKey) => {
    const [year, month, day] = dateKey.split("-").map(Number);
    return Date.UTC(year, month - 1, day);
  };
  const today = new Date();
  const todayKey = localDateKey(today);
  let streakDays = 0;
  if (playedDates.length) {
    let expectedDay = dayNumber(todayKey);
    const latestDay = dayNumber(playedDates[0]);
    if (expectedDay - latestDay > 86400000) expectedDay -= 86400000;
    for (const dateKey of playedDates) {
      const currentDay = dayNumber(dateKey);
      if (currentDay !== expectedDay) break;
      streakDays += 1;
      expectedDay -= 86400000;
    }
  }
  return {
    accuracy: totalAnswers ? Math.round((totalCorrect / totalAnswers) * 100) : null,
    streak: streakDays,
  };
}

function focusCategoryDescription() {
  const weak = weakCategoryStats();
  if (weak.length) return `${weak.length} ${weak.length === 1 ? "area" : "areas"} to practise`;
  if (!categoryStats().length) return "Mixed questions until we know your strengths";
  return "Revisit your lowest-scoring areas";
}

function currentCategory() {
  if (selectedCategory === "review") {
    return {
      id: "review",
      name: "Review missed questions",
      filter: (question) => missedQuestions.some((missed) => missed.prompt === question.prompt),
    };
  }
  return categories.find((category) => category.id === selectedCategory) || categories[0];
}

function startRound() {
  stopSpeech();
  stopWordGameTimer();
  wordGame = null;
  roundCategory = currentCategory();
  round = chooseQuestions(ROUND_SIZE, roundCategory);
  if (!round.length) {
    renderHome();
    return;
  }
  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  mistakes = [];
  answerHistory = [];
  selectedAnswer = null;
  stage = "quiz";
  renderQuestion();
}

function startWordGame() {
  launchWordGame(wordGameProgress.level);
}

function resetWordGameProgress() {
  wordGameProgress.level = 1;
  saveWordGameProgress();
}

function launchWordGame(level) {
  stopSpeech();
  stopWordGameTimer();
  const difficulty = Math.min(level, 5);
  const duration = Math.max(15, WORD_GAME_DURATION - Math.max(0, level - 5) * 2);
  const levelWords = wordGameWords.filter((entry) => entry.difficulty === difficulty);
  const choices = levelWords.filter(({ word }) => word !== wordGameProgress.previousWord);
  const nextWord = choices[Math.floor(Math.random() * choices.length)] || levelWords[0];
  wordGameProgress.level = level;
  wordGameProgress.previousWord = nextWord.word;
  saveWordGameProgress();
  const answerLetters = [...new Set(nextWord.word)];
  const distractorLetters = shuffle(
    "abcdefghijklmnopqrstuvwxyz".split("").filter((letter) => !answerLetters.includes(letter)),
  );
  wordGame = {
    ...nextWord,
    level,
    duration,
    guessed: [],
    letterTiles: shuffle([...answerLetters, ...distractorLetters.slice(0, 15 - answerLetters.length)]),
    deadline: Date.now() + duration * 1000,
    state: "playing",
  };
  stage = "word-game";
  renderWordGame();
  wordGameTimerId = window.setInterval(updateWordGameTimer, 200);
}

function stopWordGameTimer() {
  if (wordGameTimerId !== null) {
    window.clearInterval(wordGameTimerId);
    wordGameTimerId = null;
  }
}

function wordGameDrawing(timeLeft, duration) {
  const scaffoldAndFigure = [
    '<line x1="25" y1="138" x2="145" y2="138" />',
    '<line x1="48" y1="138" x2="48" y2="18" />',
    '<line x1="48" y1="18" x2="112" y2="18" />',
    '<line x1="112" y1="18" x2="112" y2="36" />',
    '<circle cx="112" cy="49" r="13" />',
    '<line x1="112" y1="62" x2="112" y2="99" />',
  ];
  const limbs = [
    '<line x1="112" y1="70" x2="92" y2="87" />',
    '<line x1="112" y1="70" x2="132" y2="87" />',
    '<line x1="112" y1="99" x2="94" y2="122" />',
    '<line x1="112" y1="99" x2="130" y2="122" />',
  ];
  const limbStages = Math.min(limbs.length, Math.floor(((duration - timeLeft) / duration) * limbs.length));
  return [...scaffoldAndFigure, ...limbs.slice(0, limbStages)].join("");
}

function updateWordGameTimer() {
  if (stage !== "word-game" || wordGame?.state !== "playing") {
    stopWordGameTimer();
    return;
  }
  const timeLeft = Math.max(0, Math.ceil((wordGame.deadline - Date.now()) / 1000));
  const timer = app.querySelector("[data-game-timer]");
  const figure = app.querySelector("[data-game-figure]");
  const progress = app.querySelector("[data-game-timer-progress]");
  if (timer) {
    timer.textContent = `${timeLeft} seconds`;
    timer.classList.toggle("urgent", timeLeft <= 10);
    timer.setAttribute("aria-label", `${timeLeft} seconds remaining`);
  }
  if (figure) figure.innerHTML = wordGameDrawing(timeLeft, wordGame.duration);
  if (progress) {
    progress.style.width = `${(timeLeft / wordGame.duration) * 100}%`;
    progress.parentElement.classList.toggle("urgent", timeLeft <= 10);
    progress.parentElement.setAttribute("aria-valuenow", String(timeLeft));
  }
  if (timeLeft === 0) {
    wordGame.state = "lost";
    resetWordGameProgress();
    stopWordGameTimer();
    renderWordGame();
  }
}

function renderWordGame() {
  stage = "word-game";
  const won = wordGame.state === "won";
  const lost = wordGame.state === "lost";
  const finished = won || lost;
  const letters = [...wordGame.word].map((letter) => {
    const revealed = finished || wordGame.guessed.includes(letter);
    return `<span class="word-game-slot${revealed ? " revealed" : ""}" aria-label="${revealed ? escapeHtml(letter) : "Hidden letter"}">${revealed ? escapeHtml(letter.toUpperCase()) : ""}</span>`;
  }).join("");
  const tiles = wordGame.letterTiles.map((letter) => {
    const guessed = wordGame.guessed.includes(letter);
    const correct = guessed && wordGame.word.includes(letter);
    return `
      <button class="letter-tile${correct ? " correct" : guessed ? " incorrect" : ""}" type="button" data-letter="${letter}" aria-label="Guess ${letter.toUpperCase()}" ${guessed || finished ? "disabled" : ""}>
        ${letter.toUpperCase()}
      </button>
    `;
  }).join("");
  const timeLeft = Math.max(0, Math.ceil((wordGame.deadline - Date.now()) / 1000));
  const status = won
    ? "Level complete! The next word will be harder."
    : lost
      ? "Time's up — the word was revealed."
      : "Choose the letters before the timer runs out.";

  app.innerHTML = `
    <section class="word-game-wrap" aria-labelledby="word-game-title">
      <button class="quit-button word-game-back" type="button" data-action="home">← Back to home</button>
      <div class="word-game-card">
        <div class="word-game-heading">
          <div class="word-game-promo-icon" aria-hidden="true">✦</div>
          <p class="card-label">Vocabulary game</p>
          <h1 id="word-game-title">Word Hunt</h1>
          <p>Find the word that matches the clue.</p>
        </div>
        <div class="word-game-level" aria-label="Level ${wordGame.level}">
          <span>Level</span>
          <strong>${wordGame.level}</strong>
          <span>· ${wordGame.level === 1 ? "Easy start" : wordGame.level < 4 ? "Getting trickier" : wordGame.level < 6 ? "Challenge" : "Less time"}</span>
        </div>
        <div class="word-game-clue">
          <span class="card-label">Your clue</span>
          <p>${escapeHtml(wordGame.clue)}</p>
          <span class="card-label word-game-context-label">In context</span>
          <p class="word-game-context">${escapeHtml(wordGame.context)}</p>
        </div>
        <div class="word-game-timer-row">
          <span>Time left</span>
          <strong data-game-timer aria-label="${timeLeft} seconds remaining">${timeLeft} seconds</strong>
        </div>
        <div class="word-game-timer-track${timeLeft <= 10 ? " urgent" : ""}" role="progressbar" aria-label="Time remaining" aria-valuemin="0" aria-valuemax="${wordGame.duration}" aria-valuenow="${timeLeft}">
          <span data-game-timer-progress style="width: ${(timeLeft / wordGame.duration) * 100}%"></span>
        </div>
        <svg class="word-game-figure" viewBox="0 0 160 150" role="img" aria-label="A simple line drawing builds as time runs out">
          <g data-game-figure>${wordGameDrawing(timeLeft, wordGame.duration)}</g>
        </svg>
        <div class="word-game-timer-status${lost ? " lost" : won ? " won" : ""}" role="status" aria-live="polite">
          ${status}
        </div>
        <div class="word-game-slots" role="group" aria-label="${wordGame.word.length} letters in the hidden word">${letters}</div>
        <p class="word-game-instructions">Choose from the 15 letters to complete the word.</p>
        <div class="letter-grid" role="group" aria-label="Choose a letter">${tiles}</div>
        ${
          finished
            ? `
              <div class="word-game-actions">
                <button class="button-primary" type="button" data-action="${won ? "next-word-game" : "start-word-game"}">${won ? `Start level ${wordGame.nextLevel}` : "Try again from level 1"} <span class="button-arrow" aria-hidden="true">→</span></button>
                <button class="button-secondary" type="button" data-action="home">Back to home</button>
              </div>
            `
            : ""
        }
      </div>
    </section>
  `;
}

function guessWordLetter(letter) {
  if (stage !== "word-game" || wordGame.state !== "playing" || wordGame.guessed.includes(letter)) return;
  if (wordGame.deadline <= Date.now()) {
    wordGame.state = "lost";
    resetWordGameProgress();
    stopWordGameTimer();
    renderWordGame();
    return;
  }
  wordGame.guessed.push(letter);

  if ([...new Set(wordGame.word)].every((answerLetter) => wordGame.guessed.includes(answerLetter))) {
    wordGame.state = "won";
    wordGame.nextLevel = wordGame.level + 1;
    wordGameProgress.level = wordGame.nextLevel;
    wordGameProgress.bestLevel = Math.max(wordGameProgress.bestLevel, wordGame.nextLevel);
    saveWordGameProgress();
    stopWordGameTimer();
    renderWordGame();
    return;
  }
  renderWordGame();
}

function chooseQuestions(count, category) {
  if (category.id === "review") return missedQuestions.slice(0, count);
  const shuffled = shuffle(questions.filter(category.filter));
  const chosen = [];
  if (category.id === "grammar") {
    const typedQuestion = shuffled.find((question) => question.type);
    if (typedQuestion) chosen.push(typedQuestion);
  }
  const seenCategories = new Set(chosen.map((question) => question.category));

  for (const question of shuffled) {
    if (!seenCategories.has(question.category)) {
      chosen.push(question);
      seenCategories.add(question.category);
    }
    if (chosen.length === count) break;
  }

  for (const question of shuffled) {
    if (chosen.length === count) break;
    if (!chosen.includes(question)) chosen.push(question);
  }

  return chosen;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
  }
  return shuffled;
}

function renderQuestion() {
  stopSpeech();
  stage = "quiz";
  selectedAnswer = null;
  const question = round[currentIndex];
  const progress = (currentIndex / round.length) * 100;
  const writtenAnswer = ["input", "reorder", "correction"].includes(question.type);
  const answerInstructions = {
    input: "Type the missing word or phrase",
    reorder: "Type the words in the correct order",
    correction: "Type the corrected sentence",
  };
  const wordBank = question.type === "reorder"
    ? `<div class="word-bank" aria-label="Words to use">${shuffle(question.wordBank).map((word) => `<span>${escapeHtml(word)}</span>`).join("")}</div>`
    : "";

  app.innerHTML = `
    <section class="quiz-wrap" aria-labelledby="quiz-heading">
      <div class="quiz-header">
        <h1 class="quiz-heading" id="quiz-heading">${escapeHtml(roundCategory.name)}</h1>
        <div class="quiz-meta">
          <span>Question ${currentIndex + 1} of ${round.length}</span>
          <span>${score} pts</span>
        </div>
      </div>
      <div class="progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="${round.length}" aria-valuenow="${currentIndex}">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>
      <div class="question-card">
        <span class="category-label">${escapeHtml(question.category)}</span>
        <div class="question-prompt">
          <p class="question-text">${escapeHtml(question.prompt)}</p>
          <div class="audio-controls">
            <button class="audio-button" type="button" data-action="toggle-speech" aria-pressed="false" ${"speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? "" : "disabled"}>
              🔊 Read aloud
            </button>
            <button class="audio-button speed-button" type="button" data-action="toggle-speech-speed" aria-pressed="${speechRate < 1}" ${"speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? "" : "disabled"}>
              Speed: ${speechRate < 1 ? "Slow" : "Normal"}
            </button>
          </div>
        </div>
        <p class="speech-status" id="speech-status" role="status" aria-live="polite"></p>
        ${
          writtenAnswer
            ? `
              <form class="typed-answer-form" data-answer-form>
                <label for="typed-answer">${answerInstructions[question.type]}</label>
                ${wordBank}
                <div class="typed-answer-controls">
                  <input id="typed-answer" name="answer" type="text" autocomplete="off" maxlength="160" ${question.type === "input" ? "" : 'aria-describedby="typed-answer-hint"'} required />
                  <button class="button-primary" type="submit">Check answer</button>
                </div>
                ${question.type === "correction" ? '<span id="typed-answer-hint" class="typed-answer-hint">Correct the sentence and type the complete sentence.</span>' : ""}
              </form>
            `
            : `
              <div class="answers" role="group" aria-label="Choose the best answer">
                ${question.options
                  .map(
                    (option, index) => `
                      <button class="answer-option" type="button" data-answer="${index}">
                        <span class="answer-letter">${OPTION_LETTERS[index]}</span>
                        <span class="answer-copy">${escapeHtml(option)}</span>
                      </button>
                    `,
                  )
                  .join("")}
              </div>
            `
        }
        <div id="feedback-slot" aria-live="polite"></div>
      </div>
      <div class="quiz-footer">
        <button class="quit-button" type="button" data-action="quit">← Leave quiz</button>
        <span class="quiz-heading">${streak > 1 ? `${streak} in a row!` : "Take your time"}</span>
        <button class="button-primary" type="button" data-action="next" hidden>
          ${currentIndex === round.length - 1 ? "See your results" : "Next question"}
          <span class="button-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  `;
}

function answerQuestion(answerIndex) {
  if (stage !== "quiz" || selectedAnswer !== null) return;
  const question = round[currentIndex];
  const correctAnswer = question.options[question.answer];
  submitAnswer(answerIndex === question.answer, answerIndex, correctAnswer);
}

function answerTypedQuestion(answer) {
  if (stage !== "quiz" || selectedAnswer !== null) return;
  const question = round[currentIndex];
  const normalizedAnswer = normalizeTypedAnswer(answer);
  const acceptedAnswers = question.acceptedAnswers.map(normalizeTypedAnswer);
  submitAnswer(acceptedAnswers.includes(normalizedAnswer), answer.trim(), question.acceptedAnswers[0]);
}

function normalizeTypedAnswer(answer) {
  return answer
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ");
}

function submitAnswer(isCorrect, answer, correctAnswer) {
  if (stage !== "quiz" || selectedAnswer !== null) return;
  stopSpeech();
  selectedAnswer = answer;

  const question = round[currentIndex];
  answerHistory.push({ category: question.category, correct: isCorrect });
  if (isCorrect) {
    missedQuestions = missedQuestions.filter((missed) => missed.prompt !== question.prompt);
  } else if (!missedQuestions.some((missed) => missed.prompt === question.prompt)) {
    missedQuestions.push(question);
  }
  saveMissedQuestions();
  if (["input", "reorder", "correction"].includes(question.type)) {
    app.querySelector("#typed-answer").disabled = true;
    app.querySelector('[data-answer-form] button[type="submit"]').disabled = true;
  } else {
    const options = app.querySelectorAll("[data-answer]");
    options.forEach((button, index) => {
      button.disabled = true;
      if (index === question.answer) button.classList.add("is-correct");
      if (index === answer && !isCorrect) button.classList.add("is-wrong");
      const indicator = document.createElement("span");
      indicator.className = "answer-indicator";
      indicator.setAttribute("aria-hidden", "true");
      if (index === question.answer) indicator.textContent = "✓";
      else if (index === answer) indicator.textContent = "×";
      if (indicator.textContent) button.append(indicator);
    });
  }

  if (isCorrect) {
    score += 10;
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    mistakes.push({
      question,
      selected: answer,
    });
    streak = 0;
  }

  const feedback = document.createElement("div");
  feedback.className = `feedback ${isCorrect ? "correct" : "incorrect"}`;
  feedback.innerHTML = `
    <span class="feedback-icon" aria-hidden="true">${isCorrect ? "✓" : "↗"}</span>
    <div>
      <strong>${isCorrect ? "That's right!" : `Not quite — the answer is ${escapeHtml(correctAnswer)}.`}</strong>
      <p>${escapeHtml(question.explanation)}</p>
    </div>
  `;
  app.querySelector("#feedback-slot").append(feedback);

  const scorePill = app.querySelector(".quiz-meta span:last-child");
  scorePill.textContent = `${score} pts`;
  const footerNote = app.querySelector(".quiz-footer .quiz-heading");
  footerNote.textContent = streak > 1 ? `${streak} in a row!` : isCorrect ? "Keep it going" : "Every answer is practice";
  app.querySelector('[data-action="next"]').hidden = false;
}

function advanceQuestion() {
  if (selectedAnswer === null) return;
  if (currentIndex === round.length - 1) {
    finishRound();
    return;
  }
  currentIndex += 1;
  renderQuestion();
}

function finishRound() {
  stage = "results";
  saveMastery();
  recordPracticeDay();
  saveScore({
    score,
    correct: score / 10,
    total: round.length,
    date: new Date().toISOString(),
    bestStreak,
    category: roundCategory.name,
  });
  renderResults();
}

function renderResults() {
  stage = "results";
  const correct = score / 10;
  const headline =
    correct === round.length ? "Brilliant work!" : correct >= Math.ceil(round.length * 0.6) ? "You're making progress!" : "Good practice!";
  const reviews = mistakes
    .map(({ question, selected }) => `
      <article class="review-item">
        <h3>${escapeHtml(question.prompt)}</h3>
        <p class="your-answer">Your answer: ${escapeHtml(question.acceptedAnswers ? selected : question.options[selected])}</p>
        <p class="right-answer">Correct answer: ${escapeHtml(question.acceptedAnswers ? question.acceptedAnswers[0] : question.options[question.answer])}</p>
        <p>${escapeHtml(question.explanation)}</p>
      </article>
    `)
    .join("");

  app.innerHTML = `
    <section class="results-wrap" aria-labelledby="results-heading">
      <div class="results-heading">
        <div class="results-medal" aria-hidden="true">${correct === round.length ? "★" : "✳"}</div>
        <div class="eyebrow" style="justify-content: center">Round complete</div>
        <h1 id="results-heading">${headline}</h1>
        <p>${escapeHtml(roundCategory.name)} · Every question is a step towards more confident English.</p>
      </div>
      <div class="results-stats" aria-label="Your results">
        <div class="result-stat"><strong>${score}</strong><span>Points earned</span></div>
        <div class="result-stat"><strong>${correct}/${round.length}</strong><span>Correct answers</span></div>
        <div class="result-stat"><strong>${bestStreak}</strong><span>Best streak</span></div>
      </div>
      ${renderLearningSnapshot()}
      <section class="review-section" aria-labelledby="review-heading">
        <div class="review-title">
          <h2 id="review-heading">${mistakes.length ? "A quick review" : "All clear!"}</h2>
          <span>${mistakes.length ? `${mistakes.length} to learn from` : "No missed answers"}</span>
        </div>
        ${
          mistakes.length
            ? `<div class="review-list">${reviews}</div>`
            : '<div class="perfect-message">You got every question right. Keep that streak alive with another round!</div>'
        }
        ${
          storageAvailable
            ? ""
            : '<p class="storage-note" role="status">This round is complete, but your score could not be saved in this browser.</p>'
        }
      </section>
      <div class="results-actions">
        <button class="button-primary" type="button" data-action="start">Play another round <span class="button-arrow" aria-hidden="true">→</span></button>
        <button class="button-secondary" type="button" data-action="home">Back to home</button>
      </div>
    </section>
  `;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Previous round";
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

app.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement ? event.target : null;
  if (!form?.matches("[data-answer-form]")) return;
  event.preventDefault();
  answerTypedQuestion(String(new FormData(form).get("answer") ?? ""));
});

app.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target.closest("button") : null;
  if (!target) return;

  if (target.hasAttribute("data-category")) {
    selectedCategory = target.dataset.category;
    renderHome();
    return;
  }

  if (target.hasAttribute("data-answer")) {
    answerQuestion(Number(target.dataset.answer));
    return;
  }

  if (target.hasAttribute("data-letter")) {
    guessWordLetter(target.dataset.letter);
    return;
  }

  if (target.dataset.action === "toggle-speech") {
    toggleQuestionSpeech(target);
    return;
  }

  if (target.dataset.action === "toggle-speech-speed") {
    speechRate = speechRate < 1 ? 1 : 0.75;
    target.textContent = `Speed: ${speechRate < 1 ? "Slow" : "Normal"}`;
    target.setAttribute("aria-pressed", String(speechRate < 1));
    setSpeechStatus(`Audio speed set to ${speechRate < 1 ? "slow" : "normal"}.`);
    return;
  }

  switch (target.dataset.action) {
    case "start":
      startRound();
      break;
    case "start-word-game":
      startWordGame();
      break;
    case "next-word-game":
      if (wordGame?.state === "won") launchWordGame(wordGame.nextLevel);
      break;
    case "next":
      advanceQuestion();
      break;
    case "quit":
    case "home":
      stopSpeech();
      stopWordGameTimer();
      renderHome();
      break;
  }
});

homeLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    stopWordGameTimer();
    renderHome();
  });
});

renderHome();
