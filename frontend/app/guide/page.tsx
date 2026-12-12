// SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
// All rights reserved.
// SPDX-License-Identifier: Apache-2.0

import type { Metadata } from 'next';
import { requireUser } from '@/auth/auth-guards';
import { GuideView } from '@/components/guidePage';
import { Role } from '@/enums/auth';

export const metadata: Metadata = {
	title: '使用教程',
};

export default async function GuidePage() {
	const session = await requireUser();
	const isAdmin = session.user.role === Role.Admin;
	return <GuideView isAdmin={isAdmin} />;
}
