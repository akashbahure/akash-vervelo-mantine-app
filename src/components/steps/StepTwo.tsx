import { TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

type StepTwoProps = {
    form: ReturnType<typeof useForm>;
  };

const StepTwo = ({ form }:StepTwoProps) => (
  <>
    <TextInput label="Address" {...form.getInputProps("address")} />
    <TextInput label="City" {...form.getInputProps("city")} />
  </>
);

export default StepTwo;
