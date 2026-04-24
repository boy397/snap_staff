"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { FolderKanban } from "lucide-react";
import { Project } from "./types";

interface ProjectsViewProps {
  projects: Project[];
  loadingProjects: boolean;
  projectStatusFilter: "active" | "pending" | "completed";
  setProjectStatusFilter: (status: "active" | "pending" | "completed") => void;
  getRandomColor: (id: string) => string;
}

const ProjectsView = ({
  projects,
  loadingProjects,
  projectStatusFilter,
  setProjectStatusFilter,
  getRandomColor,
}: ProjectsViewProps) => {
  const filteredProjects = projects.filter(
    (project) => project.status === projectStatusFilter,
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 px-6 py-8">
      {/* Header Section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">My Projects</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage and track your assigned projects
          </p>
        </div>

        {/* Modern Tabs */}
        <Tabs
          value={projectStatusFilter}
          onValueChange={(val) =>
            setProjectStatusFilter(val as "active" | "pending" | "completed")
          }>
          <TabsList className="rounded-2xl bg-gray-100 p-1">
            <TabsTrigger
              value="active"
              className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Active
            </TabsTrigger>

            <TabsTrigger
              value="pending"
              className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Pending
            </TabsTrigger>

            <TabsTrigger
              value="completed"
              className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Completed
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Loading State */}
      {loadingProjects ?
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600" />
        </div>
      : projects.length === 0 ?
        <Card className="rounded-2xl border border-gray-200 p-16 text-center shadow-sm">
          <FolderKanban className="mx-auto mb-4 h-10 w-10 text-gray-300" />
          <p className="text-gray-500">No projects found.</p>
        </Card>
      : filteredProjects.length === 0 ?
        <Card className="rounded-2xl border border-gray-200 p-16 text-center shadow-sm">
          <FolderKanban className="mx-auto mb-4 h-10 w-10 text-gray-300" />
          <p className="text-gray-500">
            No {projectStatusFilter} projects found.
          </p>
        </Card>
      : /* Modern Project Grid */
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project._id}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                getRandomColor(project._id),
              )}>
              {/* Accent top bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-indigo-500 to-cyan-500" />

              {/* Header */}
              <div className="mb-5 flex items-start justify-between">
                <h3
                  className="line-clamp-1 text-xl font-semibold text-gray-900"
                  title={project.name}>
                  {project.name}
                </h3>

                <Badge
                  variant="outline"
                  className={cn(
                    "capitalize",
                    project.status === "active" &&
                      "border-emerald-500 text-emerald-600",
                    project.status === "pending" &&
                      "border-yellow-500 text-yellow-600",
                    project.status === "completed" &&
                      "border-indigo-500 text-indigo-600",
                  )}>
                  {project.status}
                </Badge>
              </div>

              {/* Description */}
              <p className="mb-6 line-clamp-3 text-sm text-gray-600">
                {project.description}
              </p>

              {/* Divider */}
              <div className="mb-4 border-t border-gray-100" />

              {/* Footer Info */}
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-medium text-gray-700">
                    {project.duration}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Community</span>
                  <span className="font-medium text-gray-700">
                    {project.communityId}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Role</span>
                  <span className="font-medium text-gray-700">
                    {project.members[0]?.role || "Member"}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      }
    </div>
  );
};
export default ProjectsView;
