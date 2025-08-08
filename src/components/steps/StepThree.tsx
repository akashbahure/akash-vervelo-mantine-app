import { PasswordInput } from "@mantine/core";
import { useForm } from "@mantine/form";

type StepThreeProps = {
    form: ReturnType<typeof useForm>;
  };

const StepThree = ({ form }:StepThreeProps) => (
  <>
    <PasswordInput label="Password" {...form.getInputProps("password")} />
    <PasswordInput label="Confirm Password" {...form.getInputProps("confirmPassword")} />
  </>
);

export default StepThree;
