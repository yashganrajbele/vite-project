import { useAppSelector } from "../../../app/store";
import { selectCurrentUser } from "../../auth/store/authSelectors";

function WelcomePage() {
  const currentUser = useAppSelector(selectCurrentUser);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Welcome</h1>

      <p className="mt-4 text-lg">
        {currentUser?.firstName ?? currentUser?.username}
      </p>
    </div>
  );
}

export default WelcomePage;
