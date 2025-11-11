# Socket.IO Event Spec (Questly)

Clients join a room named `room:{code}` for each game session.

## Host -> Server
- 'host:create_game' { quizId, hostId } -> ack { code }
- 'host:start_game' { code } -> no ack
- 'host:next_question' { code } -> no ack

## Player -> Server
- 'player:join' { code, name } -> ack { playerId, ok }
- 'player:submit_answer' { code, playerId, questionId, selectedIndex } -> ack { received }

## Server -> Room
- 'server:player_joined' { players }
- 'server:show_question' { questionId, text, options, timeLimit }
- 'server:leaderboard_update' { top }
- 'server:show_results' { correctIndex, scores }
