import { UserDetails } from "@/components/user-details";

type UserDetailsPageProps = {
    params: {
        id: string;
    };
};

export default function UserDetailsPage({ params }: UserDetailsPageProps) {
    return <UserDetails userId={params.id} />;
}
