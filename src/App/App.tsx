import { useState } from 'react';
import ProgressBar from '../components/progressBar/progressBar';
import QuestionBlock from '../components/questionBlock/questionBlock';
import { surveyPages } from '../data/data';
import styles from './App.module.scss'; 

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [isSurveyCompleted, setIsSurveyCompleted] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const currentPage = surveyPages[currentStep - 1];
  const isLastStep = currentStep >= surveyPages.length;

    const handleRestart = () => {
    setIsSurveyCompleted(false);
    setCurrentStep(1);
    setAnswers({});
  };

  const isCurrentQuestionAnswered = () => {
    const answer = answers[currentPage.question.id];
    if (!currentPage.question.required) return true;
    if (!answer) return false;

    if (currentPage.question.type === 'multiple') {
      try {
        const selected = JSON.parse(answer);
        return selected.length > 0;
      } catch {
        return false;
      }
    }
    return answer.trim().length > 0;
  };

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentPage.question.id]: value,
    }));
  };

  const handleNext = () => setCurrentStep(prev => prev + 1);
  const handlePrev = () => currentStep > 1 && setCurrentStep(prev => prev - 1);

  const handleComplete = () => {
    setIsSurveyCompleted(true);
    console.log(answers);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  };

  const progress = ((currentStep - 1) / surveyPages.length) * 100;

  
  const getSelectedAnswers = () => {
    const answer = answers[currentPage.question.id];
    if (!answer) return [];
    
    try {
      return currentPage.question.type === 'multiple' 
        ? JSON.parse(answer) 
        : [answer];
    } catch {
      return [answer];
    }
  };

  if (isSurveyCompleted) {
    return (
      <div className={styles.app}>
        <div className={styles.container}>
          <div className={styles.completionMessage}>
            <h2>Спасибо за участие!</h2>
            <p>Ваши ответы сохранены.</p>
            <button
              onClick={handleRestart}
              className={`${styles.button} ${styles.primaryButton}`}
            >
              Вернуться на главную
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <h1>Онлайн-опрос</h1>
        <div className={styles.content}>
          <a
            className={styles.copyLink}
            onClick={handleCopyLink}
            role="button"
            tabIndex={0}
          >
            {isCopied ? 'Скопировано!' : 'Поделиться ссылкой'}
          </a>
          <QuestionBlock
            question={currentPage.question}
            selectedAnswers={getSelectedAnswers()}
            onAnswerChange={handleAnswerChange}
            isMultiple={currentPage.question.type === 'multiple'}
          />
        </div>
        <ProgressBar progress={progress} />
        <div className={styles.controls}>
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={styles.button}
          >
            Назад
          </button>
          {isLastStep ? (
            <button
              onClick={handleComplete}
              disabled={!isCurrentQuestionAnswered()}
              className={`${styles.button} ${styles.primaryButton}`}
            >
              Завершить
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isCurrentQuestionAnswered()}
              className={`${styles.button} ${styles.primaryButton}`}
            >
              Далее
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;