import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Ensure public directories exist
const certDir = path.resolve('public', 'certificates')
if (!fs.existsSync(certDir)) {
  fs.mkdirSync(certDir, { recursive: true })
}

// 1. Restore Sakshi's Resume PDF (213 KB)
const resumeBackup = 'C:/Users/Admin/.gemini/antigravity-ide/brain/3b73192e-910c-4d9f-aad4-491bae3ca1bb/.tempmediaStorage/f22fd79639cd4b1a.pdf'
const resumeTarget = path.resolve('public', 'Sakshi_Nandyalkar_Resume.pdf')
if (fs.existsSync(resumeBackup)) {
  fs.copyFileSync(resumeBackup, resumeTarget)
}

// 2. Add Sakshi's NASSCOM Certificate from Downloads (Sakshi_Nandyalkar_160429.pdf)
const downloadPdf = 'C:/Users/Admin/Downloads/Sakshi_Nandyalkar_160429.pdf'
if (fs.existsSync(downloadPdf)) {
  fs.copyFileSync(downloadPdf, path.resolve(certDir, 'Sakshi_Nandyalkar_160429.pdf'))
  fs.copyFileSync(downloadPdf, path.resolve('public', 'Sakshi_Nandyalkar_160429.pdf'))
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
