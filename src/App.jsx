import {useState} from 'react';
import {generateQuiz} from './server/Gemini';
import './App.css';

function App(){
  const [topic,setTopic]=useState('');
  const [numberOfQuestions,setNumberOfQuestions]=useState(5);

  const [quiz,setQuiz]=useState([]);
  const [currentQues,setCurrentQues]=useState(0);

  const [selectedAns,setSelectedAns]=useState('');
  const [score,setScore]=useState(0);

  const [loading,setLoading]=useState(false);
  const [quizStart,setQuizStart]=useState(false);
  const [quizfinish,setQuizFinish]=useState(false);

  async function startQuiz(){
    if(!topic.trim()){
      alert("Please enter a topic")
      return;
    }
    
    try{
      setLoading(true)

      const generatedQuiz=await generateQuiz(topic,numberOfQuestions);

      setQuiz(generatedQuiz);

      setCurrentQues(0);
      setScore(0);
      setSelectedAns("")

      setQuizStart(true);
      setQuizFinish(false);
    }
    catch (error) {
  console.error("QUIZ ERROR:", error);

  alert(
    `Failed to generate quiz:\n${error.message}`
  );
}
    finally{
        setLoading(false);
      }
    }
    function selectAnswer(option){
      if(selectedAns)
        return;
      setSelectedAns(option);

      if(option===quiz[currentQues].answer){
        setScore((prevScore)=>prevScore+1);
      }
    }

    function nextQuestion(){
      if(currentQues+1<quiz.length){
        setCurrentQues((prevQues)=>prevQues+1);
        setSelectedAns("");
      }
      else{
        setQuizFinish(true)
      }
    }

    function restartQuiz(){
      setQuizStart(false)
      setQuizFinish(false)

      setQuiz([])
      setCurrentQues(0)
      setScore(0)
      setSelectedAns("")
    }
    if(loading){
      return(
        <div className="app">
          <div className="loading">
            <h2>Your quiz is being generated...</h2>
            <p>Please Wait</p>
          </div>
        </div>
      );
    }

    if(!quizStart){
      return(
        <div className="app">
          <div className="quiz-box">
            <h1>Ai Quiz App🖥️</h1>
            <p>Enter any topic and let AI create a quzi!</p>

            <input 
            type="text"
            placeholder="Enter a topic"
            value={topic}
            onChange={(e)=>setTopic(e.target.value)}
            />
            <select
            value={numberOfQuestions}
            onChange={(e)=>setNumberOfQuestions(Number(e.target.value))}
            >
              <option value={5}>05 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={25}>25 Questions</option>
              <option value={50}>50 Questions</option>
            </select>

            <button onClick={startQuiz}>Generate Quiz</button>
          </div>
        </div>
      )
    }
    if(quizfinish){
      return(
        <div className="app">
          <div className="quiz-box">
            <h1>Quiz Finished!</h1>
            <h2>Your score is: {score}/{quiz.length}</h2>
            <p>
              Percentage:{" "}
              {Math.round((score / quiz.length) * 100)}%
            </p>

            <button onClick={restartQuiz}>Create another quiz</button>
          </div>
        </div>
      )
    }
    const question=quiz[currentQues]
    
    return(
      <div className="app">
          <div className="quiz-box">
            <div className="progress">
              Question {currentQues+1} of {quiz.length}
            </div>
            <h2>{question.question}</h2>

            <div className="options">
              {question.options.map((option,index)=>{
                let className="option";

                if(selectedAns){
                  if(option===question.answer){
                    className +=" correct"

                  }
                  else if(option===selectedAns)
                    className +=" incorrect"
                }
                return(
                  <button
                  key={index}
                  className={className}
                  onClick={()=>selectAnswer(option)}
                  >
                    {option}
                  </button>
                )
              })} 
            </div>

            {selectedAns && (<button
              className="next-btn"
              onClick={nextQuestion}>
                {currentQues+1===quiz.length
                ?"Finish Quiz"
                :"Next Question"}
              </button>
            )}
          </div>
        </div>
    )
    
  }

  export default App;