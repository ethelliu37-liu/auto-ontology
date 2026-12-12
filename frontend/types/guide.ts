// SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
// All rights reserved.
// SPDX-License-Identifier: Apache-2.0

export type GuideActionLink = {
	label: string;
	href: string;
	adminOnly?: boolean;
};

export type GuideItem = {
	title: string;
	body: string;
	tip?: string;
	action?: GuideActionLink;
};

export type GuideSection = {
	id: string;
	stepLabel: string;
	title: string;
	summary: string;
	items: GuideItem[];
};
