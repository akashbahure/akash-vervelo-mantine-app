import { useForm } from "@mantine/form";
import {
  Stepper,
  Button,
  Group,
  Box,
  Card,
  Title,
  Stack,
} from "@mantine/core";
import { useState } from "react";
import StepOne from "./steps/StepOne";
import StepTwo from "./steps/StepTwo";
import StepThree from "./steps/StepThree";
import Review from "./steps/Review";
import SuccessMessage from "./SuccessMessage";

const StepperForm = () => {
  const [active, setActive] = useState(0);
  const [successMsg, setSuccessMsg] = useState("");


  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      address: "",
      city: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      name: (value:string) =>
        value.trim().length < 2 ? "Enter at least 2 characters" : null,

      email: (value:string) =>
        /^\S+@\S+$/.test(value) ? null : "Enter a valid email",

      address: (value:string) =>
        value.trim().length < 5 ? "Enter a valid address" : null,

      city: (value:string) =>
        value.trim().length < 2 ? "Enter a valid city name" : null,

      password: (value:string) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,

      confirmPassword: (value:string, values:any) =>
        value !== values.password ? "Passwords do not match" : null,
    },
  });

  const nextStep = () => {
    if (active === 0) {
      if (!form.validateField("name").hasError && !form.validateField("email").hasError) {
        setActive((prev) => prev + 1);
      }
    } else if (active === 1) {
      if (!form.validateField("address").hasError && !form.validateField("city").hasError) {
        setActive((prev) => prev + 1);
      }
    } else if (active === 2) {
      if (
        !form.validateField("password").hasError &&
        !form.validateField("confirmPassword").hasError
      ) {
        setActive((prev) => prev + 1);
      }
    }
  };

  const prevStep = () => setActive((current) => current - 1);

  const handleSubmit = () => {
    const validation = form.validate();
    if (!validation.hasErrors) {
        setSuccessMsg(`Thank you, Your details was submitted.`);
        form.reset();
        setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  return (
    <Box maw={1000} mx="auto" my="xl">
      <Card shadow="md" padding="xl" radius="md" withBorder>
        <Title order={3} ta="center" mb="lg">
          Multi-Step Form
        </Title>

        <Stepper active={active} onStepClick={setActive}>
          <Stepper.Step label="Personal Info" >
            <Stack maw={400} >
              <StepOne form={form} />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Address">
            <Stack>
              <StepTwo form={form} />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Security">
            <Stack>
              <StepThree form={form} />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Review">
            <Stack>
              <Review form={form} />
            </Stack>
          </Stepper.Step>
        </Stepper>

        <Group justify="space-between" mt="xl">
          {active > 0 && (
            <Button variant="default" onClick={prevStep}>
              Back
            </Button>
          )}
          {active < 3 ? (
            <Button onClick={nextStep}>Next</Button>
          ) : (
            <Button color="green" onClick={handleSubmit}>
              Submit
            </Button>
          )}
        </Group>
        {successMsg && <SuccessMessage message={successMsg} />}

      </Card>
    </Box>
  );
};

export default StepperForm;
