const quesJSON = [
  // Food & Drink
  {
    category: 'Food & Drink',
    id: 'qa-1',
    correctAnswer: 'Three',
    options: ['Two', 'Three', 'Four', 'Five'],
    questions: "How many pieces of bun are in a McDonald's Big Mac?"
  },
  {
    category: 'Food & Drink',
    id: 'qa-2',
    correctAnswer: 'Italy',
    options: ['France', 'Italy', 'Spain', 'Germany'],
    questions: 'Which country is famous for inventing pizza?'
  },
  {
    category: 'Food & Drink',
    id: 'qa-3',
    correctAnswer: 'Coffee',
    options: ['Tea', 'Coffee', 'Milk', 'Juice'],
    questions: 'Which drink is made from roasted coffee beans?'
  },
  {
    category: 'Food & Drink',
    id: 'qa-4',
    correctAnswer: 'Vitamin C',
    options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'],
    questions: 'Which vitamin is commonly found in oranges?'
  },

  // Science
  {
    category: 'Science',
    id: 'qa-5',
    correctAnswer: 'Oxygen',
    options: ['Nitrogen', 'Oxygen', 'Carbon Dioxide', 'Hydrogen'],
    questions: 'Which gas do humans need to breathe to survive?'
  },
  {
    category: 'Science',
    id: 'qa-6',
    correctAnswer: 'Mars',
    options: ['Earth', 'Venus', 'Mars', 'Jupiter'],
    questions: 'Which planet is known as the Red Planet?'
  },
  {
    category: 'Science',
    id: 'qa-7',
    correctAnswer: 'H2O',
    options: ['CO2', 'H2O', 'O2', 'NaCl'],
    questions: 'What is the chemical formula of water?'
  },
  {
    category: 'Science',
    id: 'qa-8',
    correctAnswer: 'Sun',
    options: ['Moon', 'Mars', 'Sun', 'Venus'],
    questions: 'What is the main source of energy for Earth?'
  },

  // Technology
  {
    category: 'Technology',
    id: 'qa-9',
    correctAnswer: 'JavaScript',
    options: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    questions: 'Which programming language is primarily used to add interactivity to web pages?'
  },
  {
    category: 'Technology',
    id: 'qa-10',
    correctAnswer: 'MongoDB',
    options: ['React', 'Express', 'MongoDB', 'Node.js'],
    questions: 'Which of these is a NoSQL database?'
  },
  {
    category: 'Technology',
    id: 'qa-11',
    correctAnswer: 'HyperText Markup Language',
    options: [
      'HyperText Markup Language',
      'HighText Machine Language',
      'HyperTool Multi Language',
      'HomeText Markup Language'
    ],
    questions: 'What is the full form of HTML?'
  },
  {
    category: 'Technology',
    id: 'qa-12',
    correctAnswer: 'React',
    options: ['Angular', 'React', 'Laravel', 'Django'],
    questions: 'Which JavaScript library is used to build user interfaces?'
  },

  // Geography
  {
    category: 'Geography',
    id: 'qa-13',
    correctAnswer: 'New Delhi',
    options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'],
    questions: 'What is the capital of India?'
  },
  {
    category: 'Geography',
    id: 'qa-14',
    correctAnswer: 'Pacific Ocean',
    options: ['Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'],
    questions: 'Which is the largest ocean in the world?'
  },
  {
    category: 'Geography',
    id: 'qa-15',
    correctAnswer: 'Mount Everest',
    options: ['K2', 'Mount Everest', 'Kangchenjunga', 'Makalu'],
    questions: 'What is the highest mountain in the world above sea level?'
  },

  // History
  {
    category: 'History',
    id: 'qa-16',
    correctAnswer: '1947',
    options: ['1942', '1945', '1947', '1950'],
    questions: 'In which year did India gain independence?'
  },
  {
    category: 'History',
    id: 'qa-17',
    correctAnswer: 'Mahatma Gandhi',
    options: [
      'Jawaharlal Nehru',
      'Subhas Chandra Bose',
      'Mahatma Gandhi',
      'Sardar Patel'
    ],
    questions: 'Who is popularly known as the Father of the Nation in India?'
  },
  {
    category: 'History',
    id: 'qa-18',
    correctAnswer: 'Ashoka',
    options: ['Akbar', 'Ashoka', 'Chandragupta', 'Harsha'],
    questions: 'Which Indian emperor embraced Buddhism after the Kalinga War?'
  },

  // Sports
  {
    category: 'Sports',
    id: 'qa-19',
    correctAnswer: 'Cricket',
    options: ['Football', 'Hockey', 'Cricket', 'Tennis'],
    questions: 'Which sport uses a bat, ball, and wickets?'
  },
  {
    category: 'Sports',
    id: 'qa-20',
    correctAnswer: '11',
    options: ['9', '10', '11', '12'],
    questions: 'How many players are there in a football team on the field?'
  },
  {
    category: 'Sports',
    id: 'qa-21',
    correctAnswer: 'Wimbledon',
    options: ['US Open', 'Wimbledon', 'French Open', 'Australian Open'],
    questions: 'Which tennis tournament is played on grass courts?'
  },

  // General Knowledge
  {
    category: 'General Knowledge',
    id: 'qa-22',
    correctAnswer: 'Seven',
    options: ['Five', 'Six', 'Seven', 'Eight'],
    questions: 'How many continents are there in the world?'
  },
  {
    category: 'General Knowledge',
    id: 'qa-23',
    correctAnswer: '365',
    options: ['360', '364', '365', '366'],
    questions: 'How many days are there in a normal year?'
  },
  {
    category: 'General Knowledge',
    id: 'qa-24',
    correctAnswer: 'Blue Whale',
    options: ['Elephant', 'Giraffe', 'Blue Whale', 'Shark'],
    questions: 'What is the largest animal in the world?'
  },

  // Mathematics
  {
    category: 'Mathematics',
    id: 'qa-25',
    correctAnswer: '144',
    options: ['121', '132', '144', '156'],
    questions: 'What is the square of 12?'
  },
  {
    category: 'Mathematics',
    id: 'qa-26',
    correctAnswer: '25',
    options: ['15', '20', '25', '30'],
    questions: 'What is 5 multiplied by 5?'
  },
  {
    category: 'Mathematics',
    id: 'qa-27',
    correctAnswer: '180 degrees',
    options: ['90 degrees', '120 degrees', '180 degrees', '360 degrees'],
    questions: 'What is the sum of the interior angles of a triangle?'
  }
];

let score = 0;
let currentQuestions = 0;

document.querySelector("#question");
let optionsEle = document.querySelector("#options");

let scoreEl = document.querySelector("#score")

showQuestions()
function showQuestions(){
  let { correctAnswer, questions, options} = quesJSON[currentQuestions];
  
  question.textContent = questions;

  const shuffeledOptions = shuffelingOptions(options)

  options.forEach((option)=> {
    const btn = document.createElement("button");
    btn.textContent = option;
    // console.log(btn.textContent);
    optionsEle.appendChild(btn)
    btn.className = 'button'
  
    btn.addEventListener("click", ()=> {
     let comingAns = btn.firstChild.data
     if(comingAns === correctAnswer){
      score ++;
     }else{
      score = score - 0.25;
     }
     scoreEl.textContent = `Score: ${score}`;
     nextQuestion()
    })
  })
}

function nextQuestion(){
  currentQuestions ++;
  optionsEle.textContent = '';
  if(currentQuestions >= quesJSON.length){
    question.textContent = 'Quiz Completed';
  }else{
    showQuestions()
  }
}




// shuffling the options
function shuffelingOptions(options){
  for(let i = options.length - 1; i >= 0; i--){
    const j = Math.floor(Math.random() * i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options
}
shuffelingOptions([1, 2, 3, 4, 5])
options.appendChild(btn)
