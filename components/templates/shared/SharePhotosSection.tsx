"use client"

import { motion } from "framer-motion"
import { useInvitation } from "@/contexts/InvitationContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { ExternalLink } from "lucide-react"

export default function SharePhotosSection() {
  const invitation = useInvitation()
  const { language } = useLanguage()

  const raw = (invitation as any)?.sectionsData?.sharePhotos?.drive_folder_link
  const driveFolderLink = typeof raw === "string" ? raw.trim() : ""

  if (!driveFolderLink) return null

  return (
    <motion.section
      className="relative py-20 px-4 md:py-32 bg-gradient-to-b from-transparent via-accent/5 to-transparent overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-20 h-px bg-accent/40" />
            <ExternalLink className="w-6 h-6 text-accent" />
            <div className="w-20 h-px bg-accent/40" />
          </div>
          <h2 className="font-luxury text-4xl md:text-6xl text-foreground mb-4">
            {language === "ar" ? "مجلد صور المناسبة" : "Event Photos Folder"}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar"
              ? "اضغط على الزر لإضافة صوركم إلى مجلد Google Drive."
              : "Tap the button to add your photos to our Google Drive folder."}
          </p>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto bg-card border-2 border-accent/20 rounded-3xl p-10 md:p-14 shadow-2xl text-center"
          initial={{ scale: 0.95, opacity: 0, y: 40 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a
            href={driveFolderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-medium shadow hover:opacity-90 transition"
          >
            <ExternalLink className="w-4 h-4" />
            {language === "ar" ? "فتح المجلد" : "Open folder"}
          </a>
        </motion.div>
      </div>
    </motion.section>
  )
}
