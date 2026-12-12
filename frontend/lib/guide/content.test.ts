// SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
// All rights reserved.
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from 'vitest';
import { filterGuideSections, GUIDE_SECTIONS } from './content';

describe('GUIDE_SECTIONS', () => {
	it('contains all six core tutorial sections with non-empty text', () => {
		expect(GUIDE_SECTIONS.map((section) => section.id)).toEqual([
			'overview',
			'quickstart',
			'modules',
			'governance',
			'integrations',
			'troubleshooting',
		]);

		for (const section of GUIDE_SECTIONS) {
			expect(section.title.trim().length).toBeGreaterThan(0);
			expect(section.summary.trim().length).toBeGreaterThan(0);
			expect(section.items.length).toBeGreaterThan(0);
			for (const item of section.items) {
				expect(item.title.trim().length).toBeGreaterThan(0);
				expect(item.body.trim().length).toBeGreaterThan(0);
				if (item.action) {
					expect(item.action.href.startsWith('/')).toBe(true);
				}
			}
		}
	});
});

describe('filterGuideSections', () => {
	it('returns all sections when query is blank', () => {
		expect(filterGuideSections(GUIDE_SECTIONS, '   ')).toEqual(GUIDE_SECTIONS);
	});

	it('filters items by Chinese or English keyword ignoring case and whitespace', () => {
		const mcpResults = filterGuideSections(GUIDE_SECTIONS, '  mcp ');
		expect(mcpResults).toHaveLength(1);
		expect(mcpResults[0]?.id).toBe('integrations');

		const cookieResults = filterGuideSections(GUIDE_SECTIONS, 'Cookie');
		expect(cookieResults).toHaveLength(1);
		expect(cookieResults[0]?.id).toBe('troubleshooting');
		expect(cookieResults[0]?.items).toHaveLength(1);
		expect(cookieResults[0]?.items[0]?.title).toContain('导航栏');
	});

	it('returns an empty list when nothing matches', () => {
		expect(filterGuideSections(GUIDE_SECTIONS, '不存在的关键字xyz')).toEqual([]);
	});
});
