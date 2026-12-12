# SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
# All rights reserved.
# SPDX-License-Identifier: Apache-2.0

from __future__ import annotations

from unittest.mock import MagicMock

import pytest

from auto_ontology.utils import llm_invoke
from auto_ontology.vdb.postgres import PostgresVDB


def test_build_client_uses_chat_openai_for_deepseek() -> None:
    from langchain_openai import ChatOpenAI

    client = llm_invoke._build_client(
        model="deepseek-chat",
        api_key="sk-test-key",
        base_url="https://api.deepseek.com/v1",
        temperature=0.0,
        max_tokens=1024,
    )
    assert isinstance(client, ChatOpenAI)


def test_postgres_vdb_respects_embed_vector_size_env(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("EMBED_VECTOR_SIZE", "1024")
    vdb = PostgresVDB(connection_string="postgresql://u:p@localhost:5432/db")
    assert vdb.vector_size == 1024


def test_postgres_vdb_infers_vector_size_on_first_write(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.delenv("EMBED_VECTOR_SIZE", raising=False)
    vdb = PostgresVDB(connection_string="postgresql://u:p@localhost:5432/db")
    assert vdb.vector_size == 2048

    fake_store = MagicMock()
    monkeypatch.setattr(vdb, "_table_exists", lambda: False)
    monkeypatch.setattr(vdb, "_get_store", lambda: fake_store)

    written = vdb.write_to_index(
        [
            {
                "text": "sample",
                "metadata": {"id": "row-1", "embedding": [0.1] * 1024},
            }
        ]
    )
    assert written == 1
    assert vdb.vector_size == 1024
    fake_store.add_embeddings.assert_called_once()
