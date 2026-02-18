import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { mockComments, mockPosts } from '../data/mockData'
import type { Comment, Post, PostSource, ReactionType, SubmissionDraft } from '../types'

const VOTE_STORAGE_KEY = 'jonosartho_votes'
const REACTION_STORAGE_KEY = 'jonosartho_reactions'

type ReactionMap = Record<string, ReactionType>

export const usePostsStore = defineStore('posts', () => {
  const posts = ref<Post[]>([...mockPosts])
  const comments = ref<Comment[]>([...mockComments])
  const votedPostIds = ref<string[]>([])
  const reactionsByPost = ref<ReactionMap>({})

  const approvedPosts = computed(() => posts.value.filter((post) => post.status === 'approved'))
  const pendingPosts = computed(() => posts.value.filter((post) => post.status === 'pending'))
  const rejectedPosts = computed(() => posts.value.filter((post) => post.status === 'rejected'))

  const topPosts = computed(() =>
    [...approvedPosts.value]
      .sort((a, b) => b.votes - a.votes)
      .slice(0, 5),
  )

  const recentApprovedPosts = computed(() =>
    [...approvedPosts.value].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  )

  const hydrate = () => {
    try {
      const savedVotes = localStorage.getItem(VOTE_STORAGE_KEY)
      const savedReactions = localStorage.getItem(REACTION_STORAGE_KEY)

      votedPostIds.value = savedVotes ? (JSON.parse(savedVotes) as string[]) : []
      reactionsByPost.value = savedReactions ? (JSON.parse(savedReactions) as ReactionMap) : {}
    } catch {
      votedPostIds.value = []
      reactionsByPost.value = {}
    }
  }

  const persist = () => {
    localStorage.setItem(VOTE_STORAGE_KEY, JSON.stringify(votedPostIds.value))
    localStorage.setItem(REACTION_STORAGE_KEY, JSON.stringify(reactionsByPost.value))
  }

  const getPostById = (id: string) => posts.value.find((post) => post.id === id)

  const getCommentsByPost = (postId: string) => comments.value.filter((comment) => comment.postId === postId)

  const upvotePost = (postId: string) => {
    if (votedPostIds.value.includes(postId)) {
      return false
    }

    const post = getPostById(postId)
    if (!post) {
      return false
    }

    post.votes += 1
    votedPostIds.value.push(postId)
    persist()
    return true
  }

  const reactToPost = (postId: string, reaction: ReactionType) => {
    const post = getPostById(postId)
    if (!post) return

    const previousReaction = reactionsByPost.value[postId]

    if (previousReaction) {
      post.reactions[previousReaction] = Math.max(post.reactions[previousReaction] - 1, 0)
    }

    post.reactions[reaction] += 1
    reactionsByPost.value = {
      ...reactionsByPost.value,
      [postId]: reaction,
    }
    persist()
  }

  const addComment = (payload: {
    postId: string
    content: string
    author: string
    parentId?: string
    anonymous?: boolean
  }) => {
    const post = getPostById(payload.postId)
    if (!post) return

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      postId: payload.postId,
      parentId: payload.parentId,
      author: payload.anonymous ? 'অজ্ঞাতনামা' : payload.author,
      content: payload.content,
      createdAt: new Date().toISOString(),
      anonymous: payload.anonymous,
    }

    comments.value.unshift(newComment)
    post.commentsCount += 1
  }

  const submitPost = (payload: SubmissionDraft, authorName: string) => {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: payload.title,
      description: payload.description,
      shortDescription: payload.description.slice(0, 120),
      categoryId: payload.categoryId,
      seatId: payload.seatId ?? 1,
      division: payload.division,
      district: payload.district,
      exactLocation: payload.exactLocation,
      partyId: payload.partyId || undefined,
      involvedName: payload.involvedName || undefined,
      image: payload.image,
      votes: 0,
      commentsCount: 0,
      reactions: {
        support: 0,
        anger: 0,
        sad: 0,
        fear: 0,
        solidarity: 0,
      },
      status: 'pending',
      isVerified: false,
      anonymous: !payload.publishName,
      authorName: payload.publishName ? authorName : 'অজ্ঞাতনামা',
      createdAt: new Date().toISOString(),
      sources: [],
    }

    posts.value.unshift(newPost)
    return newPost.id
  }

  const approvePost = (postId: string, sources: PostSource[] = []) => {
    const post = getPostById(postId)
    if (!post) return

    post.status = 'approved'
    post.isVerified = true
    post.sources = sources.length ? sources : post.sources
  }

  const rejectPost = (postId: string, reason: string) => {
    const post = getPostById(postId)
    if (!post) return

    post.status = 'rejected'
    post.isVerified = false
    post.rejectionReason = reason
  }

  const updatePost = (postId: string, patch: Partial<Post>) => {
    const index = posts.value.findIndex((post) => post.id === postId)
    if (index === -1) return
    const current = posts.value[index]!

    posts.value[index] = {
      ...current,
      ...patch,
      id: current.id,
      title: patch.title ?? current.title,
      description: patch.description ?? current.description,
      shortDescription: patch.shortDescription ?? current.shortDescription,
      categoryId: patch.categoryId ?? current.categoryId,
      seatId: patch.seatId ?? current.seatId,
      division: patch.division ?? current.division,
      district: patch.district ?? current.district,
      votes: patch.votes ?? current.votes,
      commentsCount: patch.commentsCount ?? current.commentsCount,
      reactions: patch.reactions ?? current.reactions,
      status: patch.status ?? current.status,
      isVerified: patch.isVerified ?? current.isVerified,
      anonymous: patch.anonymous ?? current.anonymous,
      authorName: patch.authorName ?? current.authorName,
      createdAt: patch.createdAt ?? current.createdAt,
      sources: patch.sources ?? current.sources,
    }
  }

  const bulkReview = (postIds: string[], action: 'approve' | 'reject') => {
    postIds.forEach((postId) => {
      if (action === 'approve') {
        approvePost(postId)
      } else {
        rejectPost(postId, 'Bulk action দ্বারা প্রত্যাখ্যাত')
      }
    })
  }

  const addSource = (postId: string, url: string) => {
    const post = getPostById(postId)
    if (!post) return

    post.sources.push({
      id: `source-${Date.now()}-${post.sources.length + 1}`,
      url,
    })
  }

  const removeSource = (postId: string, sourceId: string) => {
    const post = getPostById(postId)
    if (!post) return

    post.sources = post.sources.filter((source) => source.id !== sourceId)
  }

  return {
    posts,
    comments,
    votedPostIds,
    reactionsByPost,
    approvedPosts,
    pendingPosts,
    rejectedPosts,
    topPosts,
    recentApprovedPosts,
    hydrate,
    getPostById,
    getCommentsByPost,
    upvotePost,
    reactToPost,
    addComment,
    submitPost,
    approvePost,
    rejectPost,
    updatePost,
    bulkReview,
    addSource,
    removeSource,
  }
})
