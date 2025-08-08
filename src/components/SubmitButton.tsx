// src/components/SubmitButton.tsx
import { Button, Loader } from "@mantine/core";

interface SubmitButtonProps {
  loading: boolean;
}

const SubmitButton = ({ loading }: SubmitButtonProps) => {
  return (
    <Button type="submit" fullWidth disabled={loading}>
      {loading ? <Loader size="xs" color="white" /> : "Submit"}
    </Button>
  );
};

export default SubmitButton;
