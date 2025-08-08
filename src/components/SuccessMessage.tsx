// src/components/SuccessMessage.tsx
import { Text } from "@mantine/core";

interface SuccessMessageProps {
  message: string;
}

const SuccessMessage = ({ message }: SuccessMessageProps) => {
  return (
    <Text mt="md" c="green" fw={500} ta="center">
      {message}
    </Text>
  );
};

export default SuccessMessage;
