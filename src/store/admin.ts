import { computed } from 'vue'
import { defineStore } from 'pinia'
import { mockSubmissionTrend, mockUsers } from '../data/mockData'
import { usePostsStore } from './posts'

export const useAdminStore = defineStore('admin', () => {
  const postsStore = usePostsStore()

  const stats = computed(() => {
    const approved = postsStore.posts.filter((post) => post.status === 'approved').length
    const pending = postsStore.posts.filter((post) => post.status === 'pending').length
    const rejected = postsStore.posts.filter((post) => post.status === 'rejected').length
    const totalVotes = postsStore.posts.reduce((sum, post) => sum + post.votes, 0)

    return [
      { label: 'Total Reports', value: postsStore.posts.length, icon: 'DocumentTextIcon', trend: '+8%' },
      { label: 'Pending Verification', value: pending, icon: 'ClockIcon', trend: '+2%' },
      { label: 'Approved', value: approved, icon: 'CheckBadgeIcon', trend: '+5%' },
      { label: 'Rejected', value: rejected, icon: 'XCircleIcon', trend: '-1%' },
      { label: 'Active Users', value: mockUsers.filter((user) => user.status === 'active').length, icon: 'UsersIcon', trend: '+3%' },
      { label: 'Total Votes', value: totalVotes, icon: 'HandThumbUpIcon', trend: '+12%' },
    ]
  })

  const pendingTable = computed(() =>
    postsStore.pendingPosts.map((post) => ({
      id: post.id,
      title: post.title,
      categoryId: post.categoryId,
      district: post.district,
      authorName: post.authorName,
      createdAt: post.createdAt,
    })),
  )

  const topVoted = computed(() => postsStore.topPosts)

  const submissionTrend = computed(() => mockSubmissionTrend)

  return {
    stats,
    pendingTable,
    topVoted,
    submissionTrend,
  }
})
