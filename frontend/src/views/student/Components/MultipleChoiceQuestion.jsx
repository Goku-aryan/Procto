import React, { useEffect, useState } from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import { Container } from '@mui/material';
import { useGetQuestionsQuery } from 'src/slices/examApiSlice';
import { useParams } from 'react-router';

export default function MultipleChoiceQuestion({
  questions = [],
  saveUserTestScore,
  submitTest,
  currentQuestion: controlledQuestion,
  setCurrentQuestion: setControlledQuestion,
}) {
  const [localQuestion, setLocalQuestion] = useState(0);
  const currentQuestion = controlledQuestion ?? localQuestion;
  const setCurrentQuestion = setControlledQuestion ?? setLocalQuestion;
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);

  const [isLastQuestion, setIsLastQuestion] = useState(false);

  useEffect(() => {
    setIsLastQuestion(questions.length > 0 && currentQuestion === questions.length - 1);
    setSelectedOption(null);
  }, [currentQuestion, questions]);

  if (!questions || questions.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" textAlign="center">
            No questions found for this exam yet.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const activeQuestion = questions[currentQuestion] || questions[0];

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleNextQuestion = () => {
    const correctOption = activeQuestion.options.find((option) => option.isCorrect);
    const isCorrect = correctOption && correctOption._id === selectedOption;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      saveUserTestScore();
    }

    setSelectedOption(null);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (submitTest) {
      submitTest();
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={3}>
          Question {currentQuestion + 1}:
        </Typography>
        <Typography variant="body1" mb={3}>
          {activeQuestion.question}
        </Typography>
        <Box mb={3}>
          <FormControl component="fieldset">
            <RadioGroup
              aria-label="quiz"
              name="quiz"
              value={selectedOption}
              onChange={handleOptionChange}
            >
              {activeQuestion.options.map((option) => (
                <FormControlLabel
                  key={option._id}
                  value={option._id}
                  control={<Radio />}
                  label={option.optionText}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </Box>
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            variant="contained"
            color="primary"
            onClick={handleNextQuestion}
            disabled={selectedOption === null}
            style={{ marginLeft: 'auto' }}
          >
            {isLastQuestion ? 'Finish' : 'Next Question'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
