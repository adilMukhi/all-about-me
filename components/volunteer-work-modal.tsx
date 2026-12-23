"use client"

import Link from "next/link"
import { useEffect } from "react"
import Image from "@/components/safe-image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import type { VolunteerWork } from "@/data/volunteer-work"
import SchoolRolesBreakdown from "@/components/school-roles-breakdown"

interface VolunteerWorkModalProps {
  experience: VolunteerWork | null
  isOpen: boolean
  onClose: () => void
  // The item's own page, linked from the bottom of the pop up
  pageHref?: string
}

export default function VolunteerWorkModal({ experience, isOpen, onClose, pageHref }: VolunteerWorkModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])

  if (!experience) {
    return null
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold pr-8" style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
            {experience.role}
          </DialogTitle>
          <p className="text-lg text-muted-foreground">
            {experience.organization} | {experience.period}
          </p>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image Section */}
          <div className="relative">
            <Image
              src={experience.image || "/placeholder.svg"}
              alt={experience.organization}
              width={300}
              height={180}
              className="rounded-lg object-cover w-full max-w-[300px]"
            />
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2">About This Role</h3>
            <p className="text-muted-foreground leading-relaxed">{experience.description}</p>
          </div>

          {experience.schoolRoles && experience.schoolRoles.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Roles</h3>
              <SchoolRolesBreakdown roles={experience.schoolRoles} />
            </div>
          )}

          {experience.sideRoles && experience.sideRoles.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Side Roles</h3>
              <ul className="space-y-1">
                {experience.sideRoles.map((side) => (
                  <li key={side.role} className="flex items-start text-sm text-muted-foreground">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      {side.role} ({side.period})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {experience.stats && experience.stats.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Key Accomplishments</h3>
              <ul className="space-y-2">
                {experience.stats.map((stat, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>{stat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Career Progression */}
          {experience.progression && experience.progression.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Roles:</h3>
              <div className="space-y-4">
                {experience.progression.map((prog, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 bg-primary rounded-full -ml-[7px]"></div>
                      <h4 className="font-medium">{prog.role}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{prog.period}</p>
                    {prog.description && <p className="text-sm text-muted-foreground">{prog.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Skills Developed</h3>
            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Learn More Button */}
          <div className="flex justify-end pt-4">
            <Button asChild>
              <a href={experience.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Learn More
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
        {pageHref && (
          <div className="flex justify-end border-t pt-4">
            <Button asChild variant="outline">
              <Link href={pageHref}>View full page</Link>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
