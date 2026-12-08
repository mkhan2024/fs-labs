import Directory from "../directory/Directory";
import Form from "../form/Form";
import SignInPrompt from "../form/SignInPrompt";
import { Show } from "@clerk/react";
import type { Department } from "../../types";

function Employees({
    departments,
    onEmployeeAdded
}: {
    departments: Department[];
    onEmployeeAdded: () => void;
}) {
    return (
        <>
            <Directory departments={departments} />

            <Show when="signed-in">
                <Form
                    departments={departments}
                    onEmployeeAdded={onEmployeeAdded}
                />
            </Show>

            <Show when="signed-out">
                <SignInPrompt />
            </Show>
        </>
    );
}

export default Employees;