import { Text } from "@mantine/core";
import { useForm } from "@mantine/form";

type ReviewProps = {
    form: ReturnType<typeof useForm>;
  };

const Review = ({ form }:ReviewProps) => {
  const data = form.values;
  return (
    <>
    <div >
      <Text>Name: {data.name}</Text>
      <Text>Email: {data.email}</Text>
      <Text>Address: {data.address}</Text>
      <Text>City: {data.city}</Text>
      </div>
    </>
  );
};

export default Review;
