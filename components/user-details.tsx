"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { SiteHeader } from "@/components/site-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchUser } from "@/lib/api";
import { User } from "@/lib/types";

type UserDetailsProps = {
    userId: string;
};

function UserDetailsSkeleton() {
    return (
        <Card className="border-white/70 bg-white/75">
            <CardHeader className="space-y-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
            </CardContent>
        </Card>
    );
}

type DetailSectionProps = {
    label: string;
    value: string;
};

function DetailSection({ label, value }: DetailSectionProps) {
    return (
        <div className="rounded-2xl border bg-background/60 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {label}
            </p>
            <p className="mt-3 text-base leading-7 text-foreground">{value}</p>
        </div>
    );
}

export function UserDetails({ userId }: UserDetailsProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchUser(userId);

                if (isMounted) {
                    setUser(data);
                }
            } catch (loadError) {
                if (isMounted) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Unable to load user."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadUser();

        return () => {
            isMounted = false;
        };
    }, [userId]);

    return (
        <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-10 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <SiteHeader
                    eyebrow="User Details"
                    title={
                        loading
                            ? "Loading profile"
                            : user?.name ?? "User profile"
                    }
                    description="Each profile view expands the core directory record into contact, company, and address details."
                />
                <Link href="/">
                    <Button variant="outline">Back to directory</Button>
                </Link>
            </div>

            {error ? (
                <Alert>
                    <AlertTitle>Unable to load the user</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : null}

            {loading ? (
                <UserDetailsSkeleton />
            ) : user ? (
                <Card className="border-white/70 bg-white/80 backdrop-blur">
                    <CardHeader className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge>{user.username}</Badge>
                            <Badge variant="outline">{user.website}</Badge>
                        </div>
                        <CardTitle className="text-3xl sm:text-4xl">
                            {user.name}
                        </CardTitle>
                        <CardDescription className="text-base">
                            {user.company.catchPhrase}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-5 md:grid-cols-2">
                        <DetailSection label="Email" value={user.email} />
                        <DetailSection label="Phone" value={user.phone} />
                        <DetailSection
                            label="Address"
                            value={`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}
                        />
                        <DetailSection
                            label="Company"
                            value={`${user.company.name} - ${user.company.bs}`}
                        />
                    </CardContent>
                </Card>
            ) : null}
        </main>
    );
}
