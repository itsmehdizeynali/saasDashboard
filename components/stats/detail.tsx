import Card from "../generic/card";
import Heading from "../generic/heading";
import Text from "../generic/text";

export default function DetailStat({
  title,
  num,
}: {
  title: string;
  num: number;
}) {
  return (
    <Card>
      <Heading variant="h4" className="mb-1">
        {title}
      </Heading>
      <Text size="xl" color="success">
        {num}
      </Text>
    </Card>
  );
}
