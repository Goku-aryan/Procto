import React, { useEffect, useRef, useState } from 'react';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import { Box, Button, Stack, Typography } from '@mui/material';

const NumberOfQuestions = ({
  questionLength,
  currentQuestion = 0,
  setCurrentQuestion,
  submitTest,
  examDurationInSeconds,
}) => {
  const totalQuestions = questionLength;
  const questionNumbers = Array.from({ length: totalQuestions }, (_, index) => index + 1);
  const handleQuestionButtonClick = (questionNumber) => {
    if (setCurrentQuestion) {
      setCurrentQuestion(questionNumber - 1);
    }
  };

  const rows = [];
  for (let i = 0; i < questionNumbers.length; i += 5) {
    rows.push(questionNumbers.slice(i, i + 5));
  }

  const [timer, setTimer] = useState(0);
  const hasStartedRef = useRef(false);
  const submitTestRef = useRef(submitTest);
  submitTestRef.current = submitTest;

  useEffect(() => {
    if (examDurationInSeconds > 0) {
      setTimer(examDurationInSeconds);
      hasStartedRef.current = true;
    }
  }, [examDurationInSeconds]);

  useEffect(() => {
    if (!hasStartedRef.current) return undefined;

    const countdown = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(countdown);
          submitTestRef.current?.();
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => {
      clearInterval(countdown);
    };
  }, [examDurationInSeconds]);

  const minutes = Math.floor(timer / 60);
  const seconds = String(timer % 60).padStart(2, '0');

  return (
    <>
      <Box
        position="sticky"
        top="0"
        zIndex={1}
        bgcolor="white"
        paddingY="10px"
        width="100%"
        px={3}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">
            Questions: {totalQuestions > 0 ? `${currentQuestion + 1}/${totalQuestions}` : '0/0'}
          </Typography>
          <Typography variant="h6">
            Time Left: {minutes}:{seconds}
          </Typography>
          <Button variant="contained" onClick={submitTest} color="error">
            Finish Test
          </Button>
        </Stack>
      </Box>

      <Box p={3} mt={5} maxHeight="270px">
        <Grid container spacing={1}>
          {rows.map((row, rowIndex) => (
            <Grid key={rowIndex} item xs={12}>
              <Stack direction="row" alignItems="center" justifyContent="start">
                {row.map((questionNumber) => (
                  <Avatar
                    key={questionNumber}
                    variant="rounded"
                    style={{
                      width: '40px',
                      height: '40px',
                      fontSize: '20px',
                      cursor: 'pointer',
                      margin: '3px',
                      background: '#ccc',
                    }}
                    onClick={() => handleQuestionButtonClick(questionNumber)}
                  >
                    {questionNumber}
                  </Avatar>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};

export default NumberOfQuestions;
