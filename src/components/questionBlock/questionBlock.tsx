import type { Question } from '../../types/data';
import styles from './questionBlock.module.scss';

interface QuestionBlockProps {
  question: Question;
  selectedAnswers: string[];
  onAnswerChange: (value: string) => void;
  isMultiple: boolean;
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({
  question,
  selectedAnswers,
  onAnswerChange,
  isMultiple
}) => {
  const handleOptionChange = (optionId: string) => {
    if (!isMultiple) {
      onAnswerChange(optionId);
      return;
    }

    const option = question.options.find(opt => opt.id === optionId);
    const isExclusive = option?.exclusive;
    const isCurrentlySelected = selectedAnswers.includes(optionId);

    let newSelected: string[];

    if (isExclusive) {
      
      newSelected = isCurrentlySelected ? [] : [optionId];
    } else {
      
      const hasExclusiveSelected = selectedAnswers.some(id => 
        question.options.find(o => o.id === id)?.exclusive
      );

      if (hasExclusiveSelected) {
        
        newSelected = [optionId];
      } else {
        
        newSelected = isCurrentlySelected
          ? selectedAnswers.filter(id => id !== optionId)
          : [...selectedAnswers, optionId];
      }
    }

    onAnswerChange(JSON.stringify(newSelected));
  };

  const isSelected = (id: string) => selectedAnswers.includes(id);

  return (
    <div className={styles.questionBlock}>
      <h3>{question.title}</h3>
      <em className={styles.questionType}>
        {isMultiple ? 'Можно выбрать несколько' : 'Один ответ'}
      </em>
      
      <ul className={styles.optionsList}>
        {question.options.map((option) => (
          <li key={option.id} className={styles.optionItem}>
            <label className={styles.optionLabel}>
              <span className={styles.optionText}>{option.text}</span>
              <input
                type={isMultiple ? "checkbox" : "radio"}
                name={`question-${question.id}`}
                checked={isSelected(option.id)}
                onChange={() => handleOptionChange(option.id)}
                className={styles.optionInput}
              />
            </label>
          </li>
        ))}
      </ul>

    </div>
  );
};

export default QuestionBlock;