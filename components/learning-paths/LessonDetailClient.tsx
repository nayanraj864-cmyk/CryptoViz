'use client'

import { useEffect } from 'react'
import { LearningPath, Lesson } from '@/lib/learning-paths/types'
import { useLearningPath } from '@/lib/hooks/useLearningPath'
import LessonViewer from '@/components/learning-paths/LessonViewer'

interface LessonDetailClientProps {
  path: LearningPath
  lesson: Lesson
  lessonIndex: number
  prevLessonId?: string
  nextLessonId?: string
}

export default function LessonDetailClient({
  path,
  lesson,
  lessonIndex,
  prevLessonId,
  nextLessonId,
}: LessonDetailClientProps) {
  const { progress, markLessonComplete, recordQuizScore, setLastActiveLesson } = useLearningPath()

  useEffect(() => {
    setLastActiveLesson(path.id, lesson.id)
  }, [path.id, lesson.id, setLastActiveLesson])

  const lessonKey = `${path.id}:${lesson.id}`
  const isCompleted = !!progress.completedLessons[lessonKey]

  const handleToggleComplete = () => {
    markLessonComplete(path.id, lesson.id)
  }

  const handleQuizScore = (score: number) => {
    recordQuizScore(lesson.id, score)
    if (score >= 70) {
      markLessonComplete(path.id, lesson.id)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <LessonViewer
        path={path}
        lesson={lesson}
        lessonIndex={lessonIndex}
        isCompleted={isCompleted}
        onToggleComplete={handleToggleComplete}
        onQuizScore={handleQuizScore}
        prevLessonId={prevLessonId}
        nextLessonId={nextLessonId}
      />
    </div>
  )
}
