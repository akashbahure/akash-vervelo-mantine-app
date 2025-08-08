
// src/components/SubmittedCard.tsx
import { Card, Text } from "@mantine/core";

interface SubmittedCardProps {
  name: string;
  email: string;
  message: string;
}

const SubmittedCard = ({ name, email, message }: SubmittedCardProps) => {
  return (
    <Card shadow="sm" withBorder style={{ border: "1px solid black" }}>
      <Text fw={700}>{name}</Text>
      <Text size="sm" c="dimmed">
        {email}
      </Text>
      <Text mt="xs">{message}</Text>
    </Card>
  );
};

export default SubmittedCard;
