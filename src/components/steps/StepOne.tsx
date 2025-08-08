import { TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';

type StepOneProps = {
  form: ReturnType<typeof useForm>;
};

const StepOne = ({ form }: StepOneProps) => {
  return (
    <div style={{display:"flex", justifyContent:"center", gap:"12px"}} >
      <TextInput label="Full Name" {...form.getInputProps('name')} />
      <TextInput label="Email" {...form.getInputProps('email')} />
    </div>
  );
};

export default StepOne;
