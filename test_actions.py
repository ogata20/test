import random
from actions import alice_action, bob_action

def test_alice_and_bob_strategy():
    """
    Tests the entire strategy by simulating a round of the game.
    """
    for _ in range(100): # Run the test 100 times with random data
        # 1. Generate a random board state
        board_state = [random.randint(0, 1) for _ in range(64)]

        # 2. Pick a random secret square
        secret_square = random.randint(0, 63)

        # 3. Alice determines which coin to flip
        square_to_flip = alice_action(secret_square, board_state)

        # 4. Flip the coin
        board_state_after_flip = board_state[:] # Create a copy
        board_state_after_flip[square_to_flip] = 1 - board_state_after_flip[square_to_flip]

        # 5. Bob determines the secret square
        bob_guess = bob_action(board_state_after_flip)

        # 6. Assert that Bob's guess is correct
        assert bob_guess == secret_square

# Run the test
if __name__ == "__main__":
    test_alice_and_bob_strategy()
