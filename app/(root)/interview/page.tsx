import Agent from "@/components/Agent";

const Page = () => {

  return (
    <>
      <h3>Interview generation</h3>

      <Agent
        userName="you"
        userId="user1"
        // profileImage={user?.profileURL}
        type="generate"
      />
    </>
  );
};

export default Page;

GOOGLE_GENERATIVE_AI_KEY="AIzaSyApgwJzMmrSDpxE2Nc3O1Nht4fFtNlhRx4"

NEXT_PUBLIC_VAPI_WEB_TOKEN="61d22e96-6604-4e36-9dac-3a55be0d6595"