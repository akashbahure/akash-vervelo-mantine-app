import {
  TextInput,
  Textarea,
  Stack,
  Title,
  Container,
  Modal,
  Text,
  Button,
  Box,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import SuccessMessage from "./SuccessMessage";
import SubmittedCard from "./SubmittedCard";
import SubmitButton from "./SubmitButton";

interface Contact {
  name: string;
  email: string;
  message: string;
}

const ContactForm = () => {
  const [submittedData, setSubmittedData] = useState<Contact[]>([]);
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [opened, setOpened] = useState(false);

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validate: {
      name: (value: string) =>
        value.length < 2 ? "Enter at least 2 characters" : null,
      email: (value: string) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email",
      message: (value: string) =>
        value.length < 5 ? "Message too short" : null,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    setLoading(true);
    setTimeout(() => {
      setSubmittedData((prev) => [...prev, values]);
      setSuccessMsg(`Thank you, ${values.name}! Your message was submitted.`);
      form.reset();
      setLoading(false);
      setTimeout(() => setSuccessMsg(""), 3000);
    }, 2000);
  };

  return (
    <Container size="sm" py="xl">
      <Box
        mx="auto"
        p="md"
        style={{
          border: "1px solid #ddd",
          borderRadius: 8,
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Title
            order={2}
            style={{
              textAlign: "center",
              fontFamily: "sans-serif",
              marginBottom: "1rem",
            }}
          >
            Contact Form
          </Title>

          <Stack style={{ fontFamily: "serif" }}>
            <TextInput
              label="Name"
              placeholder="Enter your name"
              {...form.getInputProps("name")}
            />

            <TextInput
              label="Email"
              placeholder="Enter your email"
              {...form.getInputProps("email")}
            />

            <Textarea
              label="Message"
              placeholder="Enter your message"
              {...form.getInputProps("message")}
            />

            <SubmitButton loading={loading} />
          </Stack>
        </form>

        {successMsg && <SuccessMessage message={successMsg} />}
      </Box>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Submitted Entries"
        centered
      >
        {submittedData.length === 0 ? (
          <Text>No submissions yet.</Text>
        ) : (
          <Stack mt="xl">
            
            {submittedData.map((item, index) => (
              <SubmittedCard
                key={index}
                name={item.name}
                email={item.email}
                message={item.message}
              />
            ))}
          </Stack>
        )}
      </Modal>
      <Button
        variant="outline"
        fullWidth
        mt="md"
        onClick={() => setOpened(true)}
      >
        View Submissions
      </Button>
    </Container>
  );
};

export default ContactForm;
