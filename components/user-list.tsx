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
import { fetchUsers } from "@/lib/api";
import { User } from "@/lib/types";

function UserCardSkeleton() {
    return (
        <Card className="border-white/70 bg-white/70">
            <CardHeader className="space-y-4">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-7 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-10 w-32" />
            </CardContent>
        </Card>
    );
}

export function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadUsers() {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchUsers();

                if (isMounted) {
                    setUsers(data);
                }
            } catch (loadError) {
                if (isMounted) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Unable to load users."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadUsers();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 py-12 sm:px-10 lg:px-12">
            <SiteHeader
                eyebrow="User Directory"
                title="Entelligo Internship Assignment"
                description="Pulls live user data from a public API and displays it all with a user page when clicked on view details. Built using Next.js, TypeScript, Tailwind and Shadcn"
            />

            {error ? (
                <Alert>
                    <AlertTitle>Unable to load the directory</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : null}

            <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {loading
                    ? Array.from({ length: 6 }).map((_, index) => (
                          <UserCardSkeleton key={index} />
                      ))
                    : users.map((user) => (
                          <Card
                              key={user.id}
                              className="border-white/70 bg-white/75 backdrop-blur"
                          >
                              <CardHeader>
                                  <div className="flex items-center justify-between gap-4">
                                      <Badge>{user.username}</Badge>
                                      <Badge variant="outline">
                                          #{user.id}
                                      </Badge>
                                  </div>
                                  <CardTitle>{user.name}</CardTitle>
                                  <CardDescription>
                                      {user.company.name}
                                  </CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                  <div className="space-y-2 text-sm text-muted-foreground">
                                      <p>{user.email}</p>
                                      <p>{user.phone}</p>
                                      <p>
                                          {user.address.city},{" "}
                                          {user.address.zipcode}
                                      </p>
                                  </div>
                                  <Link
                                      href={`/users/${user.id}`}
                                      className="inline-flex"
                                  >
                                      <Button>View details</Button>
                                  </Link>
                              </CardContent>
                          </Card>
                      ))}
            </section>
        </main>
    );
}
